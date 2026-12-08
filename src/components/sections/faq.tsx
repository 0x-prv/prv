"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";
import { cardH3 } from "@/components/ui/Type";
import { SectionHeading } from "./section-heading";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="px-4 pb-20 pt-6 sm:px-6 sm:pb-28 sm:pt-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions before we start."
          centered
        />

        <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 md:gap-6">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-500 ease-out hover:border-[var(--page-accent)]/40 hover:bg-white/[0.05] sm:p-8 ${
                  isOpen ? "border-[var(--page-accent)]/40 bg-white/[0.05]" : ""
                }`}
              >
                <div
                  className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20 ${
                    isOpen ? "opacity-20" : ""
                  }`}
                  style={{ background: "var(--page-accent)" }}
                />

                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="relative z-10 flex w-full items-start justify-between gap-4 text-left"
                >
                  <h3 className={`${cardH3} text-base sm:text-lg`}>
                    {faq.question}
                  </h3>
                  <span
                    className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm text-zinc-400 transition-all duration-500 ease-out group-hover:rotate-45 group-hover:border-[var(--page-accent)]/60 group-hover:text-[var(--page-accent)] ${
                      isOpen
                        ? "rotate-45 border-[var(--page-accent)]/60 text-[var(--page-accent)]"
                        : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className={`relative z-10 grid transition-all duration-500 ease-out opacity-0 group-hover:mt-4 group-hover:grid-rows-[1fr] group-hover:opacity-100 ${
                    isOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm leading-7 text-zinc-400 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}