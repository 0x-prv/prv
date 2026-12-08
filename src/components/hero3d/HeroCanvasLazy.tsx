"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { DOT_PITCH } from "./DotFieldBackdrop";
import { StaticPortrait } from "./StaticPortrait";

// Next 16 only allows ssr:false inside a Client Component, which is why this
// boundary exists instead of importing the canvas from the server hero.
// `loading` holds the static portrait in place while the chunk arrives;
// without it the hero is blank for as long as the WebGL bundle takes.
const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <StaticPortrait />,
});

type Tier = {
  rows: number;
  pointSize: number;
  lensPx: number;
  drift: boolean;
};

export function HeroCanvasLazy() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [tier, setTier] = useState<Tier | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);

    const small = window.innerWidth < 1024;
    // One row per grid cell down the hero, so the portrait's halftone lands
    // on the same pitch as the background dot field rather than near it.
    const rows = Math.round((window.innerHeight * 1.06) / DOT_PITCH);
    setTier({
      rows: Math.max(60, rows),
      pointSize: DOT_PITCH,
      lensPx: small ? 124 : 250,
      // Touch devices have no cursor, so the lens drifts on its own path.
      drift: window.matchMedia("(hover: none)").matches,
    });

    return () => mq.removeEventListener("change", sync);
  }, []);

  // Mount on first intersection; stop the render loop once scrolled away.
  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const showCanvas = !reduced && mounted && tier;

  return (
    <div ref={ref} className="absolute inset-0">
      {showCanvas ? (
        <HeroCanvas
          rows={tier.rows}
          pointSize={tier.pointSize}
          lensPx={tier.lensPx}
          drift={tier.drift}
          active={active}
        />
      ) : (
        <StaticPortrait />
      )}
    </div>
  );
}
