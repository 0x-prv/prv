import type { ReactNode } from "react";
import { legalH2 } from "@/components/ui/Type";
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
    <div className="shell pb-24 pt-[calc(var(--header-h)+4rem)] lg:pt-[calc(var(--header-h)+6rem)]">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          as="h1"
          eyebrow="Legal"
          thin={title}
          bold={bold}
          description={intro}
        />

        {updated ? (
          <p className="mt-10 border-t border-[color:var(--line)] pt-6 text-[0.85rem] text-mist">
            Last updated {updated}
          </p>
        ) : null}

        <div className="mt-14 space-y-12">{children}</div>
      </div>
    </div>
  );
}

/** One numbered clause. */
export function LegalSection({
  title,
  children,
}: {
  n: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="min-w-0">
        <h2 className={legalH2}>{title}</h2>
        <div className="mt-3 space-y-3 text-sm leading-7 text-mist sm:text-base sm:leading-8 [&_a]:text-bone [&_a]:underline [&_a]:underline-offset-4 [&_li]:marker:text-mist [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {children}
        </div>
      </div>
    </section>
  );
}
