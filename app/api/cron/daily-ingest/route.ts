import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { GoogleGenAI, Type } from "@google/genai";
import { fetchLatestEditorials, type ScrapedEditorial } from "@/lib/scraper";
import { saveDailyEdition } from "@/lib/redis";
import type { Article, DailyEdition } from "@/types/editorial";

// Node.js runtime is the Next.js 16 default (required for rss-parser/cheerio);
// `export const runtime` is rejected when cacheComponents is enabled.
export const maxDuration = 300;

const MODEL = "gemini-3.5-flash-lite";

const TOPICS = [
  "Supreme Court", "Federalism", "Parliament", "Elections", "Governance",
  "Monetary Policy", "Inflation", "Fiscal Deficit", "Trade", "Agriculture",
  "Geopolitics", "Foreign Policy", "Defense", "Multilateralism",
  "Climate Change", "Renewable Energy", "Conservation", "Pollution",
  "Social Issues", "Education", "Healthcare", "Science & Tech",
];

/** Strict JSON schema for one processed Article (mirrors types/editorial.ts). */
const articleSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Clean editorial title/headline" },
    topicTag: { type: Type.STRING, enum: TOPICS, description: "Single best matching topic tag" },
    summaryHook: { type: Type.STRING, description: "2-sentence summary of the editorial's argument" },
    difficulty: { type: Type.STRING, enum: ["Beginner", "Intermediate", "Advanced"] },
    tone: { type: Type.STRING, description: 'Editorial tone, e.g. "Analytical & Cautiously Optimistic"' },
    estimatedReadTime: { type: Type.STRING, description: 'e.g. "4 min read"' },
    paragraphs: {
      type: Type.ARRAY,
      description: "One entry per original paragraph, in order, 4-5 paragraphs. originalText must be copied verbatim.",
      items: {
        type: Type.OBJECT,
        properties: {
          index: { type: Type.INTEGER, description: "1-based paragraph number" },
          originalText: { type: Type.STRING, description: "Verbatim original paragraph text" },
          simplifiedText: { type: Type.STRING, description: "Grade-8 plain-English explanation of this paragraph" },
          realWorldAnalogy: { type: Type.STRING, description: "Concrete real-world or historical analogy" },
          keyTakeaway: { type: Type.STRING, description: "1-line key takeaway bullet" },
          highlightTokens: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "2-4 difficult vocabulary words/phrases appearing verbatim in originalText",
          },
        },
        required: ["index", "originalText", "simplifiedText", "realWorldAnalogy", "keyTakeaway", "highlightTokens"],
      },
    },
    vocabulary: {
      type: Type.ARRAY,
      description: "Contextual definitions for the highlighted vocabulary in this article",
      items: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING },
          phonetic: { type: Type.STRING, description: "IPA pronunciation" },
          partOfSpeech: {
            type: Type.STRING,
            enum: ["noun", "verb", "adjective", "adverb", "idiom", "phrasal verb", "latin maxim"],
          },
          contextualMeaning: { type: Type.STRING, description: "Meaning exactly as used in this editorial" },
          generalMeaning: { type: Type.STRING, description: "Standard dictionary definition" },
          synonyms: { type: Type.ARRAY, items: { type: Type.STRING } },
          antonyms: { type: Type.ARRAY, items: { type: Type.STRING } },
          exampleSentence: { type: Type.STRING },
        },
        required: ["word", "partOfSpeech", "contextualMeaning", "generalMeaning", "synonyms", "antonyms", "exampleSentence"],
      },
    },
    quiz: {
      type: Type.ARRAY,
      description: "Exactly 8 multiple-choice comprehension questions, each with exactly 4 options",
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING, description: 'Unique id like "slug-q1"' },
          questionNumber: { type: Type.INTEGER, description: "1-based question number" },
          questionType: {
            type: Type.STRING,
            enum: ["Main Idea", "Inference", "Tone & Stance", "Vocabulary in Context", "Factual / Logical"],
          },
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Exactly 4 options [A, B, C, D]" },
          correctAnswerIndex: { type: Type.INTEGER, description: "0 to 3" },
          explanation: { type: Type.STRING, description: "Pedagogical explanation citing the paragraph index" },
          relatedParagraphIndex: { type: Type.INTEGER },
        },
        required: ["id", "questionNumber", "questionType", "question", "options", "correctAnswerIndex", "explanation"],
      },
    },
  },
  required: ["title", "topicTag", "summaryHook", "difficulty", "tone", "estimatedReadTime", "paragraphs", "vocabulary", "quiz"],
};

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "editorial"
  );
}

function isAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const auth = request.headers.get("authorization") ?? "";
  if (auth === `Bearer ${secret}`) return true;
  try {
    return new URL(request.url).searchParams.get("secret") === secret;
  } catch {
    return false;
  }
}

async function processArticle(
  ai: GoogleGenAI,
  scraped: ScrapedEditorial
): Promise<Article | null> {
  const numbered = scraped.paragraphs
    .map((p, i) => `[Paragraph ${i + 1}] ${p}`)
    .join("\n\n");
  const prompt = `You are an editorial reading coach for UPSC/GRE aspirants. Process this editorial from The Hindu into the strict JSON schema.

Headline: ${scraped.originalHeadline}
Source: ${scraped.sourceUrl}

Editorial body (${scraped.paragraphs.length} extracted paragraphs, numbered):
---
${numbered}
---

Instructions:
- Create exactly one paragraphs[] entry per extracted paragraph above, in the same order, index starting at 1. Copy originalText VERBATIM from the numbered paragraph — do not summarize, merge, split, or invent text. If there are more than 5 paragraphs, keep the first 5; if fewer than 4, keep all of them.
- For EVERY paragraph write a thorough simplifiedText (2-3 sentences of Grade-8 plain English covering the paragraph's full argument — not a one-liner), a specific realWorldAnalogy (a concrete real-world or historical policy example tied to that paragraph's point — never generic filler), a one-line keyTakeaway, and 2-4 highlightTokens (difficult words appearing verbatim in that paragraph).
- Pick the single best topicTag from the allowed enum.
- Write a 2-sentence summaryHook capturing the editorial's argument.
- Provide contextual vocabulary definitions (word, phonetic IPA, partOfSpeech, contextualMeaning as used here, generalMeaning, synonyms, antonyms, exampleSentence) for the highlighted terms.
- Generate EXACTLY 8 MCQs (quiz) covering the article — a mix of Main Idea, Inference, Tone & Stance, Vocabulary in Context, and Factual / Logical — each with exactly 4 options, correctAnswerIndex 0-3, an explanation citing the paragraph index, and relatedParagraphIndex. id format: "${slugify(scraped.title)}-q<n>".`;

  const response = await ai.models.generateContent({
    model: MODEL,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: articleSchema,
      temperature: 0.3,
    },
  });

  const text = response.text;
  if (!text) return null;
  const parsed = JSON.parse(text) as Omit<
    Article,
    "id" | "originalHeadline" | "sourceUrl" | "publishedAt" | "author"
  >;

  return {
    ...parsed,
    id: slugify(scraped.title),
    title: parsed.title?.trim() || scraped.title,
    originalHeadline: scraped.originalHeadline,
    sourceUrl: scraped.sourceUrl,
    publishedAt: scraped.publishedAt,
    author: scraped.author,
    // Anchor originalText to the scraped source paragraphs (Gemini sometimes paraphrases despite instructions).
    paragraphs: (parsed.paragraphs ?? []).map((p, i) => ({
      ...p,
      index: p.index ?? i + 1,
      originalText: scraped.paragraphs[i] ?? p.originalText,
    })),
    vocabulary: parsed.vocabulary ?? [],
    quiz: (parsed.quiz ?? []).map((q, i) => ({
      ...q,
      questionNumber: q.questionNumber ?? i + 1,
      id: q.id || `${slugify(scraped.title)}-q${i + 1}`,
    })),
  };
}

async function runIngestion() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured");

  const scraped = await fetchLatestEditorials(5);
  if (scraped.length === 0) {
    throw new Error("No editorials could be scraped from The Hindu RSS feed");
  }

  const ai = new GoogleGenAI({ apiKey });
  const articles: Article[] = [];
  const failures: { title: string; error: string }[] = [];

  for (const item of scraped) {
    try {
      const article = await processArticle(ai, item);
      if (article && article.paragraphs.length > 0 && article.quiz.length > 0) {
        articles.push(article);
      } else {
        failures.push({ title: item.title, error: "Gemini returned an empty/invalid article" });
      }
    } catch (error) {
      console.error(`[cron] Failed to process "${item.title}":`, error);
      failures.push({
        title: item.title,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  if (articles.length === 0) {
    throw new Error("All articles failed Gemini processing");
  }

  const now = new Date();
  const date = now.toISOString().slice(0, 10);
  const displayDate = now.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  const vocabularyIndex = articles.flatMap((article) =>
    article.vocabulary.map((v) => ({
      ...v,
      occurrences: [
        {
          articleId: article.id,
          articleTitle: article.title,
          date,
          sentence:
            article.paragraphs.find((p) =>
              p.originalText.toLowerCase().includes(v.word.toLowerCase())
            )?.originalText ?? article.summaryHook,
        },
      ],
    }))
  );

  const edition: DailyEdition = {
    date,
    displayDate,
    status: "published",
    articles,
    vocabularyIndex,
    metadata: {
      totalArticles: articles.length,
      generatedAt: now.toISOString(),
      modelUsed: MODEL,
    },
  };

  await saveDailyEdition(edition);
  // Expire the homepage's cached edition so the new live edition shows immediately.
  revalidateTag("daily-edition", "max");

  return {
    ok: true,
    edition: { date, displayDate },
    articlesProcessed: articles.length,
    articles: articles.map((a) => a.id),
    failures,
  };
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    return NextResponse.json(await runIngestion());
  } catch (error) {
    console.error("[cron] daily-ingest failed:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Ingestion failed" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  return GET(request);
}
