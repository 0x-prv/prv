"use client";

import dynamic from "next/dynamic";

/**
 * Client-only boundary for the hero portrait so three.js stays out of the
 * server bundle and off the critical path; the hero copy paints first.
 */
const StippleLens = dynamic(() => import("./StippleLens"), {
  ssr: false,
  loading: () => null,
});

export function StippleLensLazy() {
  return <StippleLens />;
}
