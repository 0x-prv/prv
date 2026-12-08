"use client";

import dynamic from "next/dynamic";

// Client-only: the overlay reads the viewport and opens a WebGL context, so
// there is nothing useful to prerender. No loading fallback on purpose — the
// page must look complete without it.
const LensOverlay = dynamic(
  () => import("./LensOverlay").then((m) => m.LensOverlay),
  { ssr: false }
);

export function LensOverlayLazy() {
  return <LensOverlay />;
}
