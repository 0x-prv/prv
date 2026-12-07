import type { ReactNode } from "react";
import { accentGradient, displayBlack, displayThin } from "./Type";

type Props = {
  eyebrow?: string;
  lineOne: string;
  lineTwo?: string;
  description?: ReactNode;
  /** Renders lineTwo in the orange-to-pink gradient. */
  gradient?: boolean;
  className?: string;
};

/**
 * The two-line contrast headline used at the top of every inner page:
 * hairline first line, heavy second line.
 */
export function PageHeader({
  eyebrow,
  lineOne,
  lineTwo,
  description,
  gradient = true,
  className = "",
}: Props) {
  return (
    <header className={`mb-12 ${className}`}>
      {eyebrow && (
        <p className="mb-5 font-mono text-[0.65rem] uppercase tracking-[0.28em] text-[color:var(--accent-from)]">
          {eyebrow}
        </p>
      )}

      <h1 className="text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.92] tracking-[-0.035em]">
        <span className={`block text-white ${displayThin}`}>{lineOne}</span>
        {lineTwo && (
          <span
            className={`block ${displayBlack} ${
              gradient ? accentGradient : "text-white"
            }`}
          >
            {lineTwo}
          </span>
        )}
      </h1>

      {description && (
        <p className="mt-6 max-w-xl text-pretty text-sm leading-7 text-zinc-400 sm:text-base">
          {description}
        </p>
      )}
    </header>
  );
}
