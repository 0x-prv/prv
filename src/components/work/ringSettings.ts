/**
 * Tuning for the curved project ring. These are the shipped values; in
 * `npm run dev` a tweak panel (RingTweaks) lets you change them live and
 * copy the numbers back here.
 */
export type RingSettings = {
  /** Distance from the ring's axis to each card, in px at full card width. */
  radius: number;
  /** Auto-spin speed, in cards per second. */
  spinSpeed: number;
  /** CSS perspective of the stage, in px. */
  perspective: number;
  /** Lean of the ring towards or away from the viewer, in degrees. */
  tilt: number;
  /** Card width in px on wide screens; it shrinks to fit narrow ones. */
  cardWidth: number;
  /** Card height divided by width. */
  cardRatio: number;
  /** How much side cards fade and darken as they turn away, 0 to 1. */
  edgeFade: number;
  /** Gap between neighbouring cards, as a fraction of card width. */
  spacing: number;
  autoSpin: boolean;
};

export const RING_DEFAULTS: RingSettings = {
  radius: 560,
  spinSpeed: 0.12,
  perspective: 1400,
  tilt: -4,
  cardWidth: 250,
  cardRatio: 1.32,
  edgeFade: 0.6,
  spacing: 0.12,
  autoSpin: true,
};
