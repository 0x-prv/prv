"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Arrow } from "@/components/site/Arrow";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/lib/services";

/**
 * What I build: a sticky title on the left and an accordion of disciplines
 * on the right. Opening one shows its tagline, description and stack.
 */
export function Capabilities({ showLink = true }: { showLink?: boolean }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section id="services" aria-label="Services" className="shell border-t border-[color:var(--line)] py-[clamp(5rem,12vw,10rem)]">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <PageHeader size="section" thin="From interface" bold="to chain." />
          <p className="mt-8 max-w-[44ch] text-pretty leading-[1.7] text-mist">
            Good products need more than a polished interface. I work across
            frontend, backend, AI and blockchain so the idea, the system and
            the experience are built by the same hands.
          </p>
          {showLink ? (
            <Link href="/services" className="group mt-8 inline-flex items-center gap-2 text-bone">
              <span className="link-draw">Services in detail</span>
              <Arrow className="h-3 w-3 transition-transform duration-500 group-hover:rotate-45" />
            </Link>
          ) : null}
        </div>

        <ul className="border-t border-[color:var(--line)]">
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <li key={s.title} className="border-b border-[color:var(--line)]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`cap-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="flex items-baseline gap-5">
                    <span className={`text-[clamp(1.5rem,3vw,2.4rem)] font-medium tracking-[-0.04em] transition-colors duration-300 ${isOpen ? "text-bone" : "text-bone/55 group-hover:text-bone"}`}>
                      {s.title}
                    </span>
                  </span>
                  <span aria-hidden className={`relative h-4 w-4 shrink-0 text-bone transition-transform duration-500 ease-[var(--ease-out-expo)] ${isOpen ? "rotate-45" : ""}`}>
                    <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                    <span className="absolute left-1/2 top-0 h-4 w-px bg-current" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`cap-${i}`}
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 md:grid-cols-[1.2fr_1fr]">
                        <div>
                          <p className="font-serif-italic text-[1.35rem] text-ember">{s.tagline}</p>
                          <p className="mt-3 text-pretty leading-[1.7] text-mist">{s.description}</p>
                        </div>
                        <ul className="space-y-2 text-[0.95rem] text-bone/85">
                          {s.highlights.map((h) => (
                            <li key={h} className="flex gap-3">
                              <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-ember" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
