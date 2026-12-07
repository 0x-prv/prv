/** Shared geometry so the points cloud and the lens agree on where the portrait is. */
export const PLANE = {
  /** Portrait plane half-extent in world units (source image is square). */
  half: 1.0,
};

/** Maps a world xy on the portrait plane to a 0..1 texture uv. */
export function worldToUv(x: number, y: number) {
  return [(x + PLANE.half) / (PLANE.half * 2), 1 - (y + PLANE.half) / (PLANE.half * 2)];
}
