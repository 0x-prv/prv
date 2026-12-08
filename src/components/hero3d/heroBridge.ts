/**
 * The lens lives in a fixed, full-viewport canvas so it can follow the cursor
 * anywhere on the page, while the portrait stays in the hero's own canvas.
 * Two WebGL scenes therefore have to agree on where the portrait currently
 * sits on screen, and that is all this module carries.
 *
 * The hero publishes the portrait's *visible* rect in viewport CSS pixels,
 * recomputed each frame by projecting the plane's corners through its camera,
 * so parallax, tilt and scroll are all already baked into the numbers. The
 * overlay reads the rect and maps any screen point it needs into asset UV.
 */
export type HeroRect = {
  /** Viewport CSS px of the portrait's visible top-left corner. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** False when the hero is unmounted, off-screen, or not rendering. */
  live: boolean;
};

export const heroBridge: { rect: HeroRect } = {
  rect: { x: 0, y: 0, w: 0, h: 0, live: false },
};
