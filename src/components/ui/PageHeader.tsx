import type { ReactNode } from "react";
import { Reveal } from "@/components/site/Reveal";

type Props = {
  /** Accepted for compatibility; no longer rendered. */
  eyebrow?: string;
  /** Upright first line. Omit for a single-line header. */
  thin?: string;
  /** Serif italic second line, and the only required one. */
  bold: string;
  description?: ReactNode;
  /** Kept for API compatibility; the editorial system no longer uses it. */
  gradient?: boolean;
  centered?: boolean;
  /** `page` for a route's own title, `section` for a band inside one. */
  size?: "page" | "section";
  as?: "h1" | "h2";
  className?: string;
};

/**
 * Editorial headline used across the site: an upright Geist line followed by
 * a Newsreader italic line, each revealed from behind a mask.
 */
export function PageHeader({
  thin,
  bold,
  description,
  centered = false,
  size = "page",
  as: Tag = "h2",
  className = "",
}: Props) {
  const scale =
    size === "page"
      ? "text-[clamp(2.8rem,8.4vw,7.5rem)]"
      : "text-[clamp(2.1rem,5vw,4rem)]";

  return (
    <Reveal amount={0.1} className={`${centered ? "mx-auto text-center" : ""} ${className}`}>
      <Tag className={`${scale} text-balance font-medium leading-[0.95] tracking-[-0.05em] text-bone`}>
        {thin ? (
          <span className="reveal-line">
            <span>{thin}</span>
          </span>
        ) : null}
        <span className="reveal-line">
          <span className="font-serif-italic text-bone/85" style={{ ["--d" as string]: "0.08s" }}>
            {bold}
          </span>
        </span>
      </Tag>

      {description ? (
        <div
          className={`mt-8 max-w-[58ch] text-pretty text-[1.02rem] leading-[1.7] text-mist ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </div>
      ) : null}
    </Reveal>
  );
}
