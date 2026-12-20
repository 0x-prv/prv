"use client";

import { useEffect, useRef } from "react";
import { Leva, button, useControls } from "leva";
import { RING_DEFAULTS, type RingSettings } from "./ringSettings";

/**
 * Dev-only tweak panel for the project ring (radius, spin, perspective, tilt,
 * card size, edge fade, auto spin, reset). Loaded only in `npm run dev`, so
 * leva never reaches the live site.
 */
export default function RingTweaks({ onChange }: { onChange: (s: RingSettings) => void }) {
  const latest = useRef<RingSettings>(RING_DEFAULTS);
  const setRef = useRef<((v: Partial<RingSettings>) => void) | null>(null);
  const [values, set] = useControls("Project ring", () => ({
    radius: { value: RING_DEFAULTS.radius, min: 240, max: 1400, step: 10 },
    spinSpeed: { value: RING_DEFAULTS.spinSpeed, min: 0, max: 1, step: 0.01, label: "spin speed" },
    perspective: { value: RING_DEFAULTS.perspective, min: 400, max: 3000, step: 50 },
    tilt: { value: RING_DEFAULTS.tilt, min: -25, max: 25, step: 0.5 },
    cardWidth: { value: RING_DEFAULTS.cardWidth, min: 160, max: 420, step: 2, label: "card width" },
    cardRatio: { value: RING_DEFAULTS.cardRatio, min: 0.8, max: 1.8, step: 0.01, label: "card ratio" },
    edgeFade: { value: RING_DEFAULTS.edgeFade, min: 0, max: 1, step: 0.01, label: "edge fade" },
    spacing: { value: RING_DEFAULTS.spacing, min: -0.2, max: 0.6, step: 0.01 },
    autoSpin: { value: RING_DEFAULTS.autoSpin, label: "auto spin" },
    reset: button(() => setRef.current?.(RING_DEFAULTS)),
    "copy values": button(() => {
      void navigator.clipboard?.writeText(JSON.stringify(latest.current, null, 2));
    }),
  }));
  useEffect(() => {
    setRef.current = set;
  }, [set]);

  const key = JSON.stringify(values);
  useEffect(() => {
    const next = JSON.parse(key) as RingSettings;
    latest.current = next;
    onChange(next);
  }, [key, onChange]);

  return <Leva collapsed={false} titleBar={{ title: "Project ring" }} />;
}
