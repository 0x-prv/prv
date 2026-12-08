import { ASSET, FRAME, HEAD } from "./heroLayout";

/** Top edge of the visible frame, in asset coords. Mirrors heroLayout. */
const VIS_TOP = HEAD.top + FRAME.topBleed * (HEAD.bottom - HEAD.top);
/** Right edge of the visible frame, in asset coords. */
const VIS_RIGHT = HEAD.right - FRAME.rightBleed * (HEAD.right - HEAD.left);
/** Frame height in asset coords, from how much of it the head should fill. */
const BASE_H = (HEAD.bottom - HEAD.top) / FRAME.headFill;

/**
 * Reduced-motion and pre-mount fallback.
 *
 * Reproduces heroLayout's framing in pure CSS, at every aspect rather than
 * one guessed one. heroLayout fixes the vertical framing and lets the width
 * fall out of the container, which is exactly what scaling the image to
 * `1 / BASE_H` of the container height and anchoring its right edge does.
 * Both offsets are transform percentages, so they resolve against the
 * image's own box and stay correct however wide the container gets.
 */
export function StaticPortrait() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={ASSET.src}
        alt="Portrait of Prince Villanueva"
        className="absolute right-0 top-0 w-auto max-w-none"
        style={{
          height: `${100 / BASE_H}%`,
          transform: `translate(${(1 - VIS_RIGHT) * 100}%, ${-VIS_TOP * 100}%)`,
        }}
      />
    </div>
  );
}

/** Kept exported so the framing constants are reachable from one import. */
export const STATIC_FRAMING = { HEAD, FRAME };
