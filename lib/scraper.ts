import Parser from "rss-parser";
import * as cheerio from "cheerio";

export const HINDU_EDITORIAL_RSS_URL =
  "https://www.thehindu.com/opinion/editorial/feeder/default.rss";
export const HINDU_OPINION_RSS_URL =
  "https://www.thehindu.com/opinion/feeder/default.rss";

/** Minimum substantial paragraphs required from full HTML before trusting it over the RSS fallback. */
const MIN_FULL_TEXT_PARAGRAPHS = 3;
const MAX_PARAGRAPHS = 12;
const FEED_FETCH_TIMEOUT_MS = 20_000;
const ARTICLE_FETCH_TIMEOUT_MS = 20_000;

/** Realistic browser headers — The Hindu serves bot walls to obvious bot UAs. */
const BROWSER_HEADERS: Record<string, string> = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  Accept:
    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
  "Accept-Encoding": "gzip, deflate, br",
  Connection: "keep-alive",
};

const RSS_HEADERS: Record<string, string> = {
  "User-Agent": BROWSER_HEADERS["User-Agent"],
  Accept: "application/rss+xml, application/xml, text/xml, */*",
  "Accept-Language": "en-US,en;q=0.9",
};

/** Paragraphs carrying any of these markers are subscription prompts / site chrome, not editorial copy. */
const NOISE_RE =
  /subscribe|sign[ -]?in|log[ -]?in|advertisement|read more|also read|read also|follow us|newsletter|comments?\b|premium|cookie|privacy policy|terms of use|already a subscriber/i;

/** Ancestor elements whose paragraph text is never editorial body copy. */
const NOISE_CONTAINER_RE =
  "aside, figure, nav, footer, header, .ad, .advertisement, .comments, .comment-section, .recommendation, .also-read, .related-articles, .subscribe";

/** The Hindu article body containers, best first. The last entry is a broad catch-all. */
const BODY_CONTAINER_SELECTORS = [
  "div[id*=content-body] p",
  ".articlebodycontent p",
  ".article-body p",
  ".storyboard p",
  ".article-text p",
  "article p",
];

export interface ScrapedEditorial {
  title: string;
  originalHeadline: string;
  sourceUrl: string;
  author?: string;
  publishedAt: string; // ISO date
  paragraphs: string[]; // clean editorial body paragraphs
  extractionSource: "html" | "rss-fallback";
}

type RssItem = {
  title?: string;
  link?: string;
  isoDate?: string;
  pubDate?: string;
  creator?: string;
  content?: string;
  contentSnippet?: string;
  summary?: string;
};

function cleanWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function isSubstantial(text: string): boolean {
  return text.length >= 40 && !NOISE_RE.test(text);
}

function dedupePreserveOrder(paragraphs: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const p of paragraphs) {
    const key = p.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(p);
  }
  return out;
}

/**
 * Extracts body paragraphs from full article HTML. Tries each known The Hindu
 * container in priority order and keeps the one yielding the most substantial
 * paragraphs (the broad `article p` catch-all only wins if it truly has more).
 */
function paragraphsFromHtml(html: string | null | undefined): string[] {
  if (!html) return [];
  const $ = cheerio.load(html);

  let best: string[] = [];
  for (const selector of BODY_CONTAINER_SELECTORS) {
    const candidates: string[] = [];
    $(selector).each((_, el) => {
      if ($(el).closest(NOISE_CONTAINER_RE).length) return;
      const text = cleanWhitespace($(el).text());
      if (isSubstantial(text)) candidates.push(text);
    });
    const deduped = dedupePreserveOrder(candidates);
    if (deduped.length > best.length) best = deduped;
    if (best.length >= MIN_FULL_TEXT_PARAGRAPHS && selector !== "article p") {
      // A specific container already produced a full body — no need to try the catch-all.
      break;
    }
  }
  return best.slice(0, MAX_PARAGRAPHS);
}

function paragraphsFromRichText(html: string | null | undefined): string[] {
  if (!html) return [];
  const $ = cheerio.load(`<body>${html}</body>`);
  const out: string[] = [];
  $("body p").each((_, el) => {
    const text = cleanWhitespace($(el).text());
    if (isSubstantial(text)) out.push(text);
  });
  return dedupePreserveOrder(out).slice(0, MAX_PARAGRAPHS);
}

/** Splits plain text into sentences, then groups ~3 sentences per paragraph (RSS summaries are often a single blob). */
function splitTextIntoParagraphs(text: string): string[] {
  const plain = cleanWhitespace(text);
  if (!plain) return [];
  const sentences = plain.match(/[^.!?]+[.!?]+["\u201d)]?\s*/g) ?? [plain];
  const groups: string[] = [];
  const GROUP_SIZE = 3;
  for (let i = 0; i < sentences.length; i += GROUP_SIZE) {
    groups.push(cleanWhitespace(sentences.slice(i, i + GROUP_SIZE).join(" ")));
  }
  return groups.filter(isSubstantial).slice(0, MAX_PARAGRAPHS);
}

function rssFallbackParagraphs(item: RssItem): string[] {
  const rich =
    paragraphsFromRichText(item.content).length > 0
      ? paragraphsFromRichText(item.content)
      : paragraphsFromRichText(item.contentSnippet ?? item.summary);
  if (rich.length >= MIN_FULL_TEXT_PARAGRAPHS) return rich;
  const fromText = splitTextIntoParagraphs(item.contentSnippet ?? item.summary ?? "");
  return fromText.length > rich.length ? fromText : rich;
}

/** Fetches one article page with browser headers and extracts clean body paragraphs. */
async function fetchArticleParagraphs(url: string): Promise<string[]> {
  const res = await fetch(url, {
    headers: BROWSER_HEADERS,
    signal: AbortSignal.timeout(ARTICLE_FETCH_TIMEOUT_MS),
  });
  if (!res.ok) {
    console.warn(`[scraper] Article fetch ${res.status} for ${url}`);
    return [];
  }
  return paragraphsFromHtml(await res.text());
}

function normalizeUrl(url: string): string {
  return url.trim().replace(/\/$/, "").toLowerCase();
}

async function fetchFeedItems(
  parser: Parser<Record<string, never>, RssItem>,
  url: string
): Promise<RssItem[]> {
  try {
    const feed = await parser.parseURL(url);
    return (feed.items ?? []).filter((i) => i.title && i.link);
  } catch (error) {
    console.warn(`[scraper] Failed to fetch RSS feed ${url}:`, error);
    return [];
  }
}

/**
 * Discovers candidate editorials: the Editorial feed first; if it yields fewer
 * than `limit` usable items, the broader Opinion feed is merged in. Items are
 * deduplicated by URL and capped at `limit` (4-5 per day).
 */
async function discoverItems(limit: number): Promise<RssItem[]> {
  const parser = new Parser<Record<string, never>, RssItem>({
    headers: RSS_HEADERS,
    timeout: FEED_FETCH_TIMEOUT_MS,
  });

  const seen = new Set<string>();
  const merged: RssItem[] = [];
  const addItems = (items: RssItem[]) => {
    for (const item of items) {
      const key = normalizeUrl(item.link!);
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(item);
    }
  };

  addItems(await fetchFeedItems(parser, HINDU_EDITORIAL_RSS_URL));
  console.warn(`[scraper] Editorial feed yielded ${merged.length} unique items`);

  if (merged.length < limit) {
    const before = merged.length;
    addItems(await fetchFeedItems(parser, HINDU_OPINION_RSS_URL));
    console.warn(
      `[scraper] Secondary Opinion feed: +${merged.length - before} new items (total ${merged.length})`
    );
  }

  return merged.slice(0, limit);
}

/**
 * Fetches the top `limit` latest editorials with clean body paragraphs. Each
 * article prefers full-page HTML extraction; when that yields fewer than
 * MIN_FULL_TEXT_PARAGRAPHS substantial paragraphs (paywall/bot wall/too strict),
 * it falls back cleanly to the RSS content/description. Per-article extraction
 * stats (source, paragraph count, character count) are logged via console.warn.
 */
export async function fetchLatestEditorials(limit = 5): Promise<ScrapedEditorial[]> {
  const items = await discoverItems(limit);
  const results: ScrapedEditorial[] = [];

  for (const item of items) {
    const sourceUrl = item.link!;
    let paragraphs: string[] = [];
    let extractionSource: ScrapedEditorial["extractionSource"] = "html";

    try {
      paragraphs = await fetchArticleParagraphs(sourceUrl);
    } catch (error) {
      console.warn(`[scraper] HTML fetch failed for ${sourceUrl}:`, error);
    }

    if (paragraphs.length < MIN_FULL_TEXT_PARAGRAPHS) {
      const fallback = rssFallbackParagraphs(item);
      if (fallback.length > paragraphs.length) {
        paragraphs = fallback;
        extractionSource = "rss-fallback";
      }
    }

    const charCount = paragraphs.reduce((sum, p) => sum + p.length, 0);
    console.warn(
      `[scraper] "${item.title?.trim()}" -> source=${extractionSource} paragraphs=${paragraphs.length} chars=${charCount} url=${sourceUrl}`
    );

    if (paragraphs.length === 0) continue;

    const published = item.isoDate ?? item.pubDate;
    results.push({
      title: item.title!.trim(),
      originalHeadline: item.title!.trim(),
      sourceUrl,
      author: item.creator?.trim() || undefined,
      publishedAt: published ? new Date(published).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10),
      paragraphs,
      extractionSource,
    });
  }

  return results;
}
