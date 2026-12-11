"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** How far the image drifts inside its frame, in percent of its height. */
  drift?: number;
  priority?: boolean;
};

/**
 * Image that opens from a narrow mask as it enters, then drifts gently inside
 * its frame while scrolling. Static and fully visible under reduced motion.
 */
export function ParallaxImage({ src, alt, className = "", imgClassName = "", drift = 10, priority = false }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const f = frame.current;
    const i = img.current;
    if (!f || !i) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        f,
        { clipPath: "inset(18% 18% 18% 18% round 18px)" },
        { clipPath: "inset(0% 0% 0% 0% round 18px)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: f, start: "top 85%" } }
      );
      gsap.fromTo(
        i,
        { yPercent: -drift / 2, scale: 1.12 },
        { yPercent: drift / 2, scale: 1.12, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } }
      );
    }, f);
    return () => ctx.revert();
  }, [drift]);

  return (
    <div ref={frame} className={`relative overflow-hidden rounded-[18px] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={img}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
