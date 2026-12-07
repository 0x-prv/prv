"use client";

import { useEffect, useState } from "react";
import { PLANE } from "./heroLayout";

export type SampledPortrait = {
  positions: Float32Array;
  targets: Float32Array;
  luminance: Float32Array;
  seeds: Float32Array;
  count: number;
};

type Options = {
  src: string;
  /** Sampling grid resolution; higher means denser stippling. */
  grid: number;
  /** <1 lifts shadows so a dark hoodie still resolves as dots. */
  gamma?: number;
  /** Fraction of the very darkest cells to thin out, purely for stipple texture. */
  darkThin?: number;
  depth?: number;
};

/**
 * Draws the portrait into an offscreen canvas, reads luminance per grid cell
 * and builds the point attributes. Depth comes from luminance, since there is
 * no depth map: lit areas sit forward, shadow falls back.
 */
export function useImageSampler({
  src,
  grid,
  gamma = 0.42,
  darkThin = 0.18,
  depth = 0.34,
}: Options) {
  const [data, setData] = useState<SampledPortrait | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => {
      if (cancelled) return;

      const canvas = document.createElement("canvas");
      canvas.width = grid;
      canvas.height = grid;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, grid, grid);
      const { data: px } = ctx.getImageData(0, 0, grid, grid);

      const positions: number[] = [];
      const targets: number[] = [];
      const luminance: number[] = [];
      const seeds: number[] = [];

      for (let y = 0; y < grid; y++) {
        for (let x = 0; x < grid; x++) {
          const i = (y * grid + x) * 4;
          const a = px[i + 3] / 255;
          if (a < 0.4) continue;

          const raw =
            (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
          // 74% of this portrait's opaque pixels sit under 0.1 luminance (the
          // hoodie), so lift hard. Alpha already separates subject from
          // background - luminance only drives brightness, size and depth.
          const lifted = Math.pow(raw, gamma);
          const lum = Math.min(1, Math.max(0, (lifted - 0.02) / 0.96));

          // Thin only the deepest shadow, for stipple texture rather than culling.
          if (lum < 0.18 && Math.random() < darkThin) continue;

          const u = x / (grid - 1);
          const v = y / (grid - 1);
          const wx = (u * 2 - 1) * PLANE.half;
          const wy = (1 - v * 2) * PLANE.half;
          const wz = (lum - 0.5) * depth;

          targets.push(wx, wy, wz);
          // Start scattered on a sphere shell; the intro eases these to target.
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          const r = 2.2 + Math.random() * 2.6;
          positions.push(
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi) * 0.6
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

    return () => {
      cancelled = true;
    };
  }, [src, grid, gamma, darkThin, depth]);

  return data;
}
