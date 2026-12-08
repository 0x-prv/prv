import type { ReactNode } from "react";
import { MonoLabel, legalH2 } from "@/components/ui/Type";
import { PageHeader } from "@/components/ui/PageHeader";

/**
 * Shared shell for the policy pages, so Terms, Privacy and Refund share one
 * measure, one heading scale and one rhythm instead of three near-copies.
 */
export function LegalPage({
  title,
  bold,
  intro,
  updated,
  children,
}: {
  /** Extralight first line, e.g. "Privacy". */
  title: string;
  /** Black accent second line, e.g. "Policy". */
  bold: string;
  intro: ReactNode;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          as="h1"
          eyebrow="Legal"
          thin={title}
          bold={bold}
          description={intro}
        />

        {updated ? (
          <MonoLabel className="mt-8 border-t border-white/10 pt-6">
            Last updated &middot; {updated}
          </MonoLabel>
        ) : null}

        <div className="mt-14 space-y-12">{children}</div>
      </div>
    </div>
  );
}

/** One numbered clause. */
export function LegalSection({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-4 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
      <p className="font-mono text-sm tabular-nums text-[color:var(--accent-from)] sm:pt-1">
        {String(n).padStart(2, "0")}
      </p>

      <div className="min-w-0">
        <h2 className={legalH2}>{title}</h2>
        <div className="mt-3 space-y-3 text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8 [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4 [&_li]:marker:text-zinc-600 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {children}
        </div>
      </div>
    </section>
  );
}
