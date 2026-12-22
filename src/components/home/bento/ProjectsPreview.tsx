"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { projects } from "@/lib/projects";

const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

/**
 * A small browser window that cycles through the projects, each shot pushing
 * in slowly. Holds still for reduced motion and while the tab is hidden.
 */
export function ProjectsPreview() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") setI((n) => (n + 1) % projects.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const p = projects[i];

  return (
    <div className="flex h-full flex-col">
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[0.9rem] border border-[color:var(--line-strong)] bg-[#0f0f11] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.01]">
        <div className="flex shrink-0 items-center gap-1.5 border-b border-[color:var(--line)] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
          <span className="ml-2 truncate rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[0.68rem] text-mist">
            {host(p.live)}
          </span>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden" style={{ background: p.tone.bg }}>
          <Image
            key={p.slug}
            src={p.poster}
            alt={`${p.title}, ${p.kind}`}
            fill
            sizes="(min-width: 1024px) 34vw, 90vw"
            className="shot-in object-cover object-top"
            priority={i === 0}
          />
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-3">
        <p key={p.slug} className="bento-in min-w-0 truncate text-[0.82rem] text-bone" style={{ ["--d" as string]: "0s", animationDelay: "0s" }}>
          {p.title} <span className="text-mist">· {p.kind}</span>
        </p>
        <div className="flex shrink-0 gap-1" aria-hidden>
          {projects.map((q, n) => (
            <span
              key={q.slug}
              className={`h-1 rounded-full transition-all duration-500 ${n === i ? "w-4 bg-ember" : "w-1 bg-bone/25"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
