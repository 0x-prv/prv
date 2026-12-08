"use client";

import { useEffect, useState } from "react";
import { ASSET, type HeroLayout } from "./heroLayout";

export type SampledPortrait = {
  positions: Float32Array;
  targets: Float32Array;
  luminance: Float32Array;
  seeds: Float32Array;
  count: number;
};

type Options = {
  layout: HeroLayout | null;
  /** Sample rows across the plane height; columns follow the aspect. */
  rows: number;
  /** <1 lifts shadows so a dark hoodie still resolves as dots. */
  gamma?: number;
  /** Contrast applied after the lift, which is what makes the face pop. */
  contrast?: number;
  /** Tone pivot. Below 0.5 it throws more of the range toward white. */
  pivot?: number;
  /**
   * Lowest keep-rate, in the black of the hoodie and hair. This is not only
   * a silhouette control: the lens wake recolours existing grains rather
   * than spawning its own, so wherever the floor is near zero the wake has
   * nothing to draw on and simply vanishes. It has to stay high enough that
   * the shadows keep a visible sand field for the streak to light up.
   */
  floorP?: number;
  /** Exponent on the keep-rate. >1 widens the gap between lit and shadow. */
  densityPow?: number;
  depth?: number;
};

/** Supersample factor for the offscreen read, so jittered taps have detail. */
const SS = 2;
const TAU = Math.PI * 2;

/**
 * Draws the framed crop into an offscreen canvas, then takes one jittered
 * sample per lattice cell.
 *
 * Two things kill the screen-door artefact. Rows are offset half a cell, so
 * the lattice is hexagonal rather than square and has no axis to line up on;
 * and each tap is displaced by a random angle and radius inside its cell, so
 * the jitter is isotropic instead of independent x and y (which leaves faint
 * horizontal and vertical banding). The result reads as fine sand.
 *
 * Tone is carried by DENSITY, not by dimming: a cell survives with a
 * probability set by its luminance, and the survivors are all near-white.
 * Shading dots down instead would wash the portrait into one flat grey,
 * because a stipple never covers more than about half its area; varying how
 * many dots there are is what gives the face real contrast.
 */
export function useImageSampler({
  layout,
  rows,
  gamma = 0.62,
  contrast = 1.5,
  pivot = 0.3,
  floorP = 0.2,
  densityPow = 0.95,
  depth = 0.3,
}: Options) {
  const [data, setData] = useState<SampledPortrait | null>(null);

  useEffect(() => {
    if (!layout) return;
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = ASSET.src;

    const build = () => {
      if (cancelled) return;

      const cols = Math.max(2, Math.round(rows * layout.aspect));
      const cw = cols * SS;
      const ch = rows * SS;

      const canvas = document.createElement("canvas");
      canvas.width = cw;
      canvas.height = ch;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      // Transform rather than drawImage's source rect: the crop may reach
      // slightly outside the asset, and a transform resolves that to
      // transparency instead of clipping the whole draw.
      const { crop } = layout;
      const sx = cw / (crop.w * ASSET.width);
      const sy = ch / (crop.h * ASSET.height);
      ctx.imageSmoothingQuality = "high";
      ctx.setTransform(
        sx,
        0,
        0,
        sy,
        -crop.x * ASSET.width * sx,
        -crop.y * ASSET.height * sy
      );
      ctx.drawImage(img, 0, 0, ASSET.width, ASSET.height);
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      const { data: px } = ctx.getImageData(0, 0, cw, ch);

      const sample = (fx: number, fy: number) => {
        // Bilinear, so luminance varies smoothly between jittered neighbours.
        const x = Math.min(cw - 1.001, Math.max(0, fx * cw - 0.5));
        const y = Math.min(ch - 1.001, Math.max(0, fy * ch - 0.5));
        const x0 = x | 0;
        const y0 = y | 0;
        const tx = x - x0;
        const ty = y - y0;
        let lum = 0;
        let alpha = 0;
        for (let j = 0; j < 2; j++) {
          for (let i = 0; i < 2; i++) {
            const w = (i ? tx : 1 - tx) * (j ? ty : 1 - ty);
            const o = ((y0 + j) * cw + (x0 + i)) * 4;
            lum +=
              w * (0.2126 * px[o] + 0.7152 * px[o + 1] + 0.0722 * px[o + 2]);
            alpha += w * px[o + 3];
          }
        }
        return { lum: lum / 255, alpha: alpha / 255 };
      };

      const positions: number[] = [];
      const targets: number[] = [];
      const luminance: number[] = [];
      const seeds: number[] = [];

      for (let gy = 0; gy < rows; gy++) {
        // Half-cell row offset: a hex lattice has no row or column to read as
        // a line, which a square grid always does however hard it is jittered.
        const hex = gy & 1 ? 0.5 : 0;

        for (let gx = 0; gx < cols; gx++) {
          // Isotropic disc jitter, so no artefact survives along either axis.
          const ang = Math.random() * TAU;
          const rad = Math.sqrt(Math.random()) * 0.62;
          const fx = (gx + 0.5 + hex + Math.cos(ang) * rad) / cols;
          const fy = (gy + 0.5 + Math.sin(ang) * rad) / rows;
          if (fx < 0 || fx >= 1 || fy < 0 || fy >= 1) continue;

          const { lum: raw, alpha } = sample(fx, fy);
          if (alpha < 0.45) continue;

          const lifted = Math.pow(raw, gamma);
          let lum = pivot + (lifted - pivot) * contrast;
          lum = Math.min(1, Math.max(0, lum));

          // Density is the tone. The floor keeps a thin scatter over the
          // black hoodie so the shoulders still read as a silhouette.
          const keep = floorP + (1 - floorP) * Math.pow(lum, densityPow);
          if (Math.random() > keep) continue;

          const wx = (fx * 2 - 1) * layout.halfX;
          const wy = (1 - fy * 2) * layout.halfY;
          const wz = (lum - 0.5) * depth;

          targets.push(wx, wy, wz);

          // Scattered on a shell for the intro; kept in front of the camera.
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          const r = 1.8 + Math.random() * 1.6;
          positions.push(
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi) * 0.45
          );
          luminance.push(lum);
          seeds.push(Math.random());
        }
      }

      setData({
        positions: new Float32Array(positions),
        targets: new Float32Array(targets),
        luminance: new Float32Array(luminance),
        seeds: new Float32Array(seeds),
        count: luminance.length,
      });
    };

    if (img.complete && img.naturalWidth) build();
    else img.onload = build;

    return () => {
      cancelled = true;
    };
  }, [layout, rows, gamma, contrast, pivot, floorP, densityPow, depth]);

  return data;
}
