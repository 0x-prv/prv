import { NextResponse, type NextRequest } from "next/server";
import { hasRedis, KEYS, LIKED_COOKIE, pipeline } from "@/lib/redis";

/**
 * Site visit counter, stored in Upstash Redis (see lib/redis).
 *
 * POST counts the visitor at most once a day, using a cookie to remember
 * them, and returns the running totals of visits and likes, plus whether
 * this visitor has liked the site. Without Redis credentials it answers
 * with null counts, and the sidebar simply leaves the numbers out.
 */

const COOKIE = "prv_visited";
const DAY = 60 * 60 * 24;
const EMPTY = { count: null, likes: null, liked: false };

export async function POST(request: NextRequest) {
  if (!hasRedis()) return NextResponse.json(EMPTY);

  const seen = request.cookies.has(COOKIE);
  const liked = request.cookies.has(LIKED_COOKIE);
  try {
    const [count, likes] = await pipeline([
      [seen ? "GET" : "INCR", KEYS.visits],
      ["GET", KEYS.likes],
    ]);
    const res = NextResponse.json({ count, likes, liked }, { headers: { "Cache-Control": "no-store" } });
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
    return NextResponse.json(EMPTY, { status: 502 });
  }
}
