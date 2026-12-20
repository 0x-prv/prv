"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Arrow } from "@/components/site/Arrow";
import type { Project } from "@/lib/projects";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * A project's case: its screen recording beside what it is, what it is
 * built with, and the live site and code, all in the project's own colours.
 */
export function CasePanel({ project: p }: { project: Project }) {
  const reduce = useReducedMotion();
  return (
    <div className="pb-8 sm:pb-10">
      <div
        className="grid gap-6 overflow-hidden rounded-[1.25rem] p-3 sm:p-4 lg:grid-cols-[1.45fr_1fr] lg:gap-10"
        style={{ background: p.tone.bg, color: p.tone.ink }}
      >
        <motion.div
          className="relative aspect-[16/10] overflow-hidden rounded-[0.9rem] bg-black/20"
          initial={reduce ? false : { clipPath: "inset(12% 12% 12% 12% round 14px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 14px)" }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={p.preview}
            poster={p.poster}
            muted
            loop
            playsInline
            autoPlay={!reduce}
            preload="metadata"
            aria-label={`Screen recording of ${p.title}`}
          />
        </motion.div>

        <motion.div
          className="flex flex-col justify-between gap-8 px-2 pb-3 pt-1 lg:py-6 lg:pr-6"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        >
          <div>
            <p className="text-[0.85rem] opacity-60">{p.kind}</p>
            <p className="mt-3 max-w-[48ch] text-pretty text-[1.1rem] leading-[1.6]">{p.description}</p>
          </div>

          <div>
            <p className="text-[0.8rem] opacity-60">Built with</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-full border px-3 py-1 text-[0.8rem]"
                  style={{ borderColor: `color-mix(in oklab, ${p.tone.ink} 22%, transparent)` }}
                >
                  {s}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-3 rounded-full pl-5 pr-1.5 text-[0.9rem] font-medium transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5"
                style={{ background: p.tone.accent, color: p.tone.bg }}
              >
                Visit live site
                <span className="grid h-8 w-8 place-items-center rounded-full bg-black/15 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45">
                  <Arrow />
                </span>
              </a>
              {p.repo ? (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 items-center gap-3 rounded-full border pl-5 pr-1.5 text-[0.9rem] transition-colors duration-300"
                  style={{ borderColor: `color-mix(in oklab, ${p.tone.ink} 30%, transparent)` }}
                >
                  View code on GitHub
                  <span className="grid h-8 w-8 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45">
                    <Arrow />
                  </span>
                </a>
              ) : (
                <p className="self-center text-[0.8rem] opacity-60">Client project, code is private</p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
