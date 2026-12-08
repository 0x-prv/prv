import type { ReactNode } from "react";
import { accentGradient, displayBlack, displayThin } from "./Type";

type Props = {
  eyebrow?: string;
  /** Hairline first line. Omit for a single-line header. */
  thin?: string;
  /** Heavy second line, and the only required one. */
  bold: string;
  description?: ReactNode;
  /** Renders the heavy line in the orange-to-pink gradient. */
  gradient?: boolean;
  centered?: boolean;
  /** `page` for a route's own title, `section` for a band inside one. */
  size?: "page" | "section";
  as?: "h1" | "h2";
  className?: string;
};

/**
 * The two-line contrast headline used at the top of every page and section:
 * hairline first line, heavy second line. The hero sets this pattern and
 * everything else follows it, so the whole site reads as one type system.
 *
 * `bold` rather than `thin` is the required prop: a single-line header should
 * land as the heavy accent line, not as a stray hairline.
 */
export function PageHeader({
  eyebrow,
  thin,
  bold,
  description,
  gradient = true,
  centered = false,
  size = "page",
  as: Tag = "h2",
  className = "",
}: Props) {
  const scale =
    size === "page"
      ? "text-[clamp(2.4rem,7vw,5.5rem)]"
      : "text-[clamp(1.875rem,4.6vw,3.25rem)]";

  return (
    <header className={`${centered ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow ? (
        <p className="mb-5 font-mono text-[0.65rem] uppercase tracking-[0.28em] text-[color:var(--accent-from)]">
          {eyebrow}
        </p>
      ) : null}

      <Tag className={`${scale} text-balance leading-[0.92] tracking-[-0.035em]`}>
        {thin ? (
          <span className={`block text-white ${displayThin}`}>{thin}</span>
        ) : null}
        <span
          className={`block ${displayBlack} ${
            gradient ? accentGradient : "text-white"
          }`}
        >
          {bold}
        </span>
      </Tag>

      {description ? (
        <p
          className={`mt-6 max-w-2xl text-pretty text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8 ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
