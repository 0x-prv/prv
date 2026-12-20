import { NextResponse, type NextRequest } from "next/server";
import { hasRedis, KEYS, LIKED_COOKIE, pipeline } from "@/lib/redis";

/**
 * "Tap to love" counter, stored in Upstash Redis (see lib/redis).
 *
 * POST toggles this visitor's like: the first tap adds one, the next takes
 * it back. A long-lived cookie remembers the choice, so one device counts
 * once. Returns the new total and whether the visitor now likes the site.
 */

const YEAR = 60 * 60 * 24 * 365;

export async function POST(request: NextRequest) {
  if (!hasRedis()) return NextResponse.json({ likes: null, liked: false });

  const wasLiked = request.cookies.has(LIKED_COOKIE);
  try {
    let [likes] = await pipeline([[wasLiked ? "DECR" : "INCR", KEYS.likes]]);
    if (likes < 0) {
      await pipeline([["SET", KEYS.likes, "0"]]).catch(() => {});
      likes = 0;
    }

    const res = NextResponse.json({ likes, liked: !wasLiked }, { headers: { "Cache-Control": "no-store" } });
    if (wasLiked) {
      res.cookies.delete(LIKED_COOKIE);
    } else {
      res.cookies.set(LIKED_COOKIE, "1", {
        maxAge: YEAR,
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
      });
    }
    return res;
  } catch {
    return NextResponse.json({ likes: null, liked: wasLiked }, { status: 502 });
  }
}
