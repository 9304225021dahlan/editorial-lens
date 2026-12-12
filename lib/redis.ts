import { Redis } from "@upstash/redis";
import type { DailyEdition } from "@/types/editorial";

let cachedClient: Redis | null = null;

function getRedisClient(): Redis | null {
  if (cachedClient) return cachedClient;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  cachedClient = new Redis({ url, token });
  return cachedClient;
}

function parseEdition(value: unknown): DailyEdition | null {
  if (!value) return null;
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    if (
      parsed &&
      typeof parsed === "object" &&
      Array.isArray((parsed as DailyEdition).articles)
    ) {
      return parsed as DailyEdition;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Loads the latest daily edition from Upstash Redis (`edition:latest`).
 * Returns null when Redis is unconfigured, unreachable, or holds no edition —
 * callers (e.g. app/page.tsx) fall back to the static mock edition.
 */
export async function getLatestEdition(): Promise<DailyEdition | null> {
  try {
    const redis = getRedisClient();
    if (!redis) return null;
    const value = await redis.get("edition:latest");
    return parseEdition(value);
  } catch (error) {
    console.error("[redis] getLatestEdition failed:", error);
    return null;
  }
}

/** Loads a specific day's edition (`edition:YYYY-MM-DD`). */
export async function getEditionByDate(date: string): Promise<DailyEdition | null> {
  try {
    const redis = getRedisClient();
    if (!redis) return null;
    const value = await redis.get(`edition:${date}`);
    return parseEdition(value);
  } catch (error) {
    console.error(`[redis] getEditionByDate(${date}) failed:`, error);
    return null;
  }
}

/**
 * Persists the edition under both `edition:latest` and `edition:YYYY-MM-DD`.
 * Never throws — returns quietly if Redis is unconfigured/unreachable.
 */
export async function saveDailyEdition(edition: DailyEdition): Promise<void> {
  try {
    const redis = getRedisClient();
    if (!redis) {
      console.warn("[redis] UPSTASH_REDIS_REST_URL/TOKEN not configured — skipping save.");
      return;
    }
    const payload = JSON.stringify(edition);
    await redis.set("edition:latest", payload);
    await redis.set(`edition:${edition.date}`, payload);
  } catch (error) {
    console.error("[redis] saveDailyEdition failed:", error);
  }
}
