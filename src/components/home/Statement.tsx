"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Manifesto paragraph that lights up word by word as it scrolls through the
 * viewport. Text is real DOM text, so it reads fine without JS or motion.
 */
const LINES: { text: string; serif?: boolean }[] = [
  { text: "I believe the best way to learn software is to" },
  { text: "build real things.", serif: true },
  { text: "Every project is a chance to understand a system more deeply, from how a person uses the interface to how data moves through the backend and how the pieces connect." },
];

export function Statement() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 42%", scrub: 0.6 },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section aria-label="Approach" className="shell py-[clamp(7rem,18vw,14rem)]">
      <div ref={root} className="mx-auto max-w-[22ch] text-[clamp(1.9rem,4.6vw,4.4rem)] font-medium leading-[1.08] tracking-[-0.04em] text-bone sm:max-w-[26ch]">
        <p>
          {LINES.map((line, li) => (
            <span key={li} className={line.serif ? "font-serif-italic text-ember" : undefined}>
              {line.text.split(" ").map((w, wi) => (
                <span key={wi} data-word className="inline-block">
                  {w}&nbsp;
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
