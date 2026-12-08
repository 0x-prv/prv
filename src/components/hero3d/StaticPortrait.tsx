import { ASSET, FRAME, HEAD, heroLayout } from "./heroLayout";

/**
 * Reduced-motion and pre-mount fallback. Reproduces the same framing as the
 * canvas by scaling the asset so the chosen crop fills the box exactly, rather
 * than guessing at object-position.
 */
export function StaticPortrait() {
  // Nominal desktop column aspect; the canvas recomputes this per viewport,
  // the fallback does not need to.
  const { crop } = heroLayout(0.96);
  const w = 100 / crop.w;
  const h = 100 / crop.h;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={ASSET.src}
        alt="Portrait of Prince Villanueva"
        className="absolute max-w-none"
        style={{
          width: `${w}%`,
          height: `${h}%`,
          left: `${-crop.x * w}%`,
          top: `${-crop.y * h}%`,
        }}
      />
    </div>
  );
}

/** Kept exported so the framing constants are reachable from one import. */
export const STATIC_FRAMING = { HEAD, FRAME };
