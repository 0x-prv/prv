/**
 * Minimal Upstash Redis client over its REST API (no SDK), shared by the
 * visit and like counters.
 *
 * Credentials: the Vercel Upstash integration sets KV_REST_API_URL and
 * KV_REST_API_TOKEN; a direct Upstash setup uses the UPSTASH_* names.
 */

export const KEYS = {
  visits: "portfolio:visits",
  likes: "portfolio:likes",
} as const;

/** Remembers on this device that the visitor tapped "love". */
export const LIKED_COOKIE = "prv_liked";

export function hasRedis() {
  return credentials() !== null;
}

function credentials() {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

/** Runs the commands in one round trip and returns each result as a number. */
export async function pipeline(commands: string[][]): Promise<number[]> {
  const creds = credentials();
  if (!creds) throw new Error("Redis is not configured");
  const res = await fetch(`${creds.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${creds.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Upstash pipeline failed with ${res.status}`);
  const out = (await res.json()) as { result?: number | string | null; error?: string }[];
  return out.map((r) => {
    if (r.error) throw new Error(r.error);
    return r.result == null ? 0 : Number(r.result);
  });
}
