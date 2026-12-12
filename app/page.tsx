import { Suspense } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { MOCK_EDITION } from "@/data/mockEditorials";
import { getLatestEdition } from "@/lib/redis";
import { HomeClient } from "@/components/HomeClient";

// Cache Components equivalent of `export const revalidate = 300` (route-segment
// config is rejected when cacheComponents is enabled): the Redis edition is
// revalidated every 300s, and invalidated immediately after each ingestion via
// revalidateTag("daily-edition", "max") in /api/cron/daily-ingest.
async function getCachedLatestEdition() {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("daily-edition");
  return getLatestEdition();
}

// Async child that performs the (uncached-at-prerender) Redis fetch behind a
// Suspense boundary, so the page shell prerenders instantly (Instant Navigation).
async function EditionContent() {
  const liveEdition = await getCachedLatestEdition();
  const hasLiveArticles = Boolean(liveEdition && liveEdition.articles && liveEdition.articles.length > 0);
  return <HomeClient edition={hasLiveArticles ? liveEdition! : MOCK_EDITION} isLive={hasLiveArticles} />;
}

export default function Home() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm opacity-70">Loading today&apos;s edition...</div>}>
      <EditionContent />
    </Suspense>
  );
}
