/**
 * Single source of truth for hero framing. The point sampler, the points
 * shader and the lens shader all derive their UVs from here, so the lens shows
 * exactly the pixels the particles beneath it were sampled from.
 */

/** Pre-cropped head-and-shoulders render of the source portrait. */
export const ASSET = {
  src: "/images/profile/aboutme-head-1152.webp",
  width: 1152,
  height: 946,
} as const;

/** Head bounding box in ASSET-normalised coords, origin top-left, y down. */
export const HEAD = {
  top: 0.128,
  bottom: 0.59,
  left: 0.388,
  right: 0.735,
} as const;

export const FRAME = {
  /** Head height as a fraction of the hero height. */
  headFill: 1.0,
  /** Share of the head pushed past the top edge. */
  topBleed: 0.09,
  /**
   * Share of the head pushed past the right edge. This is what buys the
   * head its size: the face sits on the left of a three-quarter head, so
   * the only way to grow the head inside a narrow column is to run more of
   * the hair off the right. headFill * (1 - rightBleed) must stay under
   * about 0.77 at this column width or the left edge starts cutting face.
   */
  rightBleed: 0.24,
  /** Sampled margin beyond the frustum, so parallax never exposes an edge. */
  overscan: 1.06,
} as const;

export const CAM = { z: 3.2, fov: 45 } as const;

/** Where the lens sphere rides, in front of the portrait plane at z = 0. */
export const LENS_Z = 0.55;

export type Crop = { x: number; y: number; w: number; h: number };
export type HeroLayout = {
  crop: Crop;
  halfX: number;
  halfY: number;
  aspect: number;
};

/** World height visible at z = 0 under the hero camera. */
export function visibleHeight() {
  return 2 * Math.tan((CAM.fov * Math.PI) / 360) * CAM.z;
}

/**
 * Picks the sub-rect of ASSET that fills a canvas of the given aspect, plus the
 * plane half-extents it maps onto. The crop is 1:1 with the camera frustum, so
 * a world xy on the plane converts to an asset uv with no scaling anywhere.
 */
export function heroLayout(aspect: number): HeroLayout {
  const assetAspect = ASSET.width / ASSET.height;
  const headH = HEAD.bottom - HEAD.top;
  const headW = HEAD.right - HEAD.left;

  // Frame height follows from how much of it the head should occupy; width
  // then follows from the canvas aspect, corrected for the asset's own aspect
  // because crop coords are normalised, not square.
  const baseH = headH / FRAME.headFill;
  const baseW = (baseH * aspect) / assetAspect;

  const top = HEAD.top + FRAME.topBleed * headH;
  const right = HEAD.right - FRAME.rightBleed * headW;

  const mx = (baseW * (FRAME.overscan - 1)) / 2;
  const my = (baseH * (FRAME.overscan - 1)) / 2;

  const crop: Crop = {
    x: right - baseW - mx,
    y: top - my,
    w: baseW + mx * 2,
    h: baseH + my * 2,
  };

  const halfY = (visibleHeight() / 2) * FRAME.overscan;
  return { crop, halfX: halfY * aspect, halfY, aspect };
}

/**
 * The sub-rect of ASSET actually visible in the hero canvas: the crop with
 * the overscan margin taken back off. The lens overlay maps screen position
 * straight into this, so it must stay in step with `heroLayout`.
 */
export function visibleCrop(aspect: number): Crop {
  const assetAspect = ASSET.width / ASSET.height;
  const headH = HEAD.bottom - HEAD.top;
  const headW = HEAD.right - HEAD.left;
  const h = headH / FRAME.headFill;
  const w = (h * aspect) / assetAspect;
  return {
    x: HEAD.right - FRAME.rightBleed * headW - w,
    y: HEAD.top + FRAME.topBleed * headH,
    w,
    h,
  };
}

/** Plane xy (world, group-local) to asset uv, with flipY textures in mind. */
export function planeToUv(x: number, y: number, l: HeroLayout) {
  const a = (x / l.halfX) * 0.5 + 0.5;
  const b = (y / l.halfY) * 0.5 + 0.5;
  return [l.crop.x + a * l.crop.w, 1 - (l.crop.y + (1 - b) * l.crop.h)];
}
