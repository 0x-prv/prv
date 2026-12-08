"use client";

/**
 * Click ripples and cursor wash, shared by every surface that reacts to
 * them: the background dot field, the portrait halftone and the lens.
 *
 * All coordinates are viewport CSS pixels and all times are seconds from one
 * clock, so three independent WebGL scenes stay in step without passing
 * anything through React. Listeners are attached on window and never call
 * preventDefault, so links and buttons keep working normally.
 */
export const MAX_RIPPLES = 5;

/** Wave speed, px/s. ~1.2s of life puts the front out past 750px. */
export const RIPPLE_SPEED = 650;
/** Life of a ripple in seconds, after which the slot is reused. */
export const RIPPLE_LIFE = 1.35;

type Ripple = { x: number; y: number; t0: number };

const ripples: Ripple[] = [];

export const pointerPx = { x: -9999, y: -9999, amp: 0 };

/** Seconds, from one clock for every reader. */
export const now = () => performance.now() / 1000;

export function addRipple(x: number, y: number) {
  ripples.push({ x, y, t0: now() });
  // Oldest out first; the shaders only ever read MAX_RIPPLES slots.
  while (ripples.length > MAX_RIPPLES) ripples.shift();
}

/**
 * Packs the live ripples into a flat [x, y, age] triplet array sized for the
 * shader. An age below zero marks an unused slot.
 */
export function packRipples(out: Float32Array) {
  const t = now();
  let w = 0;

  for (let i = 0; i < ripples.length; i++) {
    const age = t - ripples[i].t0;
    if (age > RIPPLE_LIFE) continue;
    out[w * 3] = ripples[i].x;
    out[w * 3 + 1] = ripples[i].y;
    out[w * 3 + 2] = age;
    w++;
  }
  for (let i = w; i < MAX_RIPPLES; i++) {
    out[i * 3] = 0;
    out[i * 3 + 1] = 0;
    out[i * 3 + 2] = -1;
  }
  return w;
}

let wired = false;

/** Attaches the global listeners once, however many surfaces ask for them. */
export function wireRippleInput() {
  if (wired || typeof window === "undefined") return () => {};
  wired = true;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const onPointerDown = (e: PointerEvent) => {
    if (reduced.matches) return;
    addRipple(e.clientX, e.clientY);
  };

  // The cursor wash trails the real pointer, which is what makes the dots
  // look like they spring back rather than snapping to the cursor.
  const onPointerMove = (e: PointerEvent) => {
    pointerPx.x = e.clientX;
    pointerPx.y = e.clientY;
    pointerPx.amp = 1;
  };

  const onLeave = () => {
    pointerPx.amp = 0;
  };

  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerleave", onLeave, { passive: true });

  return () => {
    window.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerleave", onLeave);
    wired = false;
  };
}
