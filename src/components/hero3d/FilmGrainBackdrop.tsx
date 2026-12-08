"use client";

import { useEffect, useRef } from "react";

const BG = "#0b0a0c";
const TILE = 128;
const TILE_COUNT = 4;
/** Grain refresh interval (ms). ~14fps reads as film, costs far less than 60. */
const GRAIN_MS = 70;
const DOT_DENSITY = 1 / 26000;

type Dot = { x: number; y: number; r: number; phase: number; speed: number };

function buildNoiseTiles(): HTMLCanvasElement[] {
  const tiles: HTMLCanvasElement[] = [];
  for (let t = 0; t < TILE_COUNT; t++) {
    const c = document.createElement("canvas");
    c.width = TILE;
    c.height = TILE;
    const ctx = c.getContext("2d");
    if (!ctx) continue;
    const img = ctx.createImageData(TILE, TILE);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = (Math.random() * 255) | 0;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      // Sparse alpha keeps the grain fine rather than a flat grey wash.
      img.data[i + 3] = Math.random() < 0.58 ? 40 : 0;
    }
    ctx.putImageData(img, 0, 0);
    tiles.push(c);
  }
  return tiles;
}

export function FilmGrainBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tiles = buildNoiseTiles();
    if (!tiles.length) return;

    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let lastGrain = -Infinity;
    let tileIndex = 0;
    let offsetX = 0;
    let offsetY = 0;

    const resize = () => {
      // DPR 1 is deliberate: grain is noise, so extra pixels buy nothing.
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      canvas.width = width;
      canvas.height = height;
      const count = Math.round(width * height * DOT_DENSITY);
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() < 0.8 ? 0.6 : 1.1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0004 + Math.random() * 0.0011,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const d of dots) {
        const tw = (Math.sin(d.phase + time * d.speed) + 1) * 0.5;
        ctx.globalAlpha = 0.12 + tw * 0.4;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      const pattern = ctx.createPattern(tiles[tileIndex], "repeat");
      if (pattern) {
        ctx.save();
        ctx.translate(offsetX, offsetY);
        ctx.fillStyle = pattern;
        ctx.fillRect(-offsetX, -offsetY, width, height);
        ctx.restore();
      }
    };

    const frame = (time: number) => {
      if (time - lastGrain >= GRAIN_MS) {
        lastGrain = time;
        tileIndex = (tileIndex + 1) % tiles.length;
        offsetX = -Math.floor(Math.random() * TILE);
        offsetY = -Math.floor(Math.random() * TILE);
      }
      draw(time);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduced.matches) {
        draw(0);
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else start();
    };

    const onResize = () => {
      resize();
      start();
    };

    resize();
    start();

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", start);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ backgroundColor: BG }}
    >
      <canvas ref={canvasRef} className="h-full w-full opacity-95" />
    </div>
  );
}
