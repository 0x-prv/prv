"use client";

import { useEffect } from "react";

const STEPS = ["Discover", "Design", "Build", "Ship"];

/**
 * First visit of the session: four steps tick off, then the curtain lifts
 * and the page builds itself in. The layout's head script marks a repeat
 * visit before paint, which hides this and drops the entrance delay; CSS
 * ends the curtain on its own, so it never sticks if scripts fail.
 */
export function IntroCurtain() {
  useEffect(() => {
    try {
      sessionStorage.setItem("prv-intro", "1");
    } catch {}
    const id = window.setTimeout(() => {
      document.documentElement.dataset.intro = "seen";
    }, 2200);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div aria-hidden className="bento-intro fixed inset-0 z-[70] grid place-items-center bg-[#08080a]">
      <div className="w-[min(20rem,78vw)]">
        <p className="text-[0.72rem] uppercase tracking-[0.2em] text-mist">Building something real</p>
        <ol className="mt-5 space-y-3">
          {STEPS.map((s, n) => (
            <li
              key={s}
              className="intro-step flex items-center gap-3 text-[1.05rem] font-medium tracking-[-0.02em] text-bone"
              style={{ ["--d" as string]: `${0.15 + n * 0.25}s` }}
            >
              <span className="grid h-6 w-6 place-items-center rounded-full border border-[color:var(--line-strong)]">
                <svg viewBox="0 0 12 12" className="intro-check h-3 w-3 text-ember" fill="none">
                  <path d="M2.5 6.2 5 8.5l4.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {s}
            </li>
          ))}
        </ol>
        <div className="mt-6 h-px overflow-hidden bg-[color:var(--line)]">
          <div className="intro-bar brand-gradient h-full" />
        </div>
      </div>
    </div>
  );
}
