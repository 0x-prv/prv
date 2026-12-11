import { NextResponse, type NextRequest } from "next/server";

/**
 * Site visit counter, stored in Upstash Redis through its REST API (no SDK).
 *
 * POST counts the visitor at most once a day, using a cookie to remember
 * them, and returns the running total. Without Redis credentials it answers
 * with a null count, and the sidebar simply leaves the number out.
 *
 * Credentials: the Vercel Upstash integration sets KV_REST_API_URL and
 * KV_REST_API_TOKEN; a direct Upstash setup uses the UPSTASH_* names.
 */

const KEY = "portfolio:visits";
const COOKIE = "prv_visited";
const DAY = 60 * 60 * 24;

function credentials() {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

async function redis(command: "incr" | "get"): Promise<number | null> {
  const creds = credentials();
  if (!creds) return null;
  const res = await fetch(`${creds.url}/${command}/${KEY}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${creds.token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Upstash ${command} failed with ${res.status}`);
  const { result } = (await res.json()) as { result: number | string | null };
  return result === null ? 0 : Number(result);
}

export async function POST(request: NextRequest) {
  if (!credentials()) {
    return NextResponse.json({ count: null });
  }

  const seen = request.cookies.has(COOKIE);
  try {
    const count = await redis(seen ? "get" : "incr");
    const res = NextResponse.json({ count }, { headers: { "Cache-Control": "no-store" } });
    if (!seen) {
      res.cookies.set(COOKIE, "1", {
        maxAge: DAY,
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
      });
    }
    return res;
  } catch {
    return NextResponse.json({ count: null }, { status: 502 });
  }
}
