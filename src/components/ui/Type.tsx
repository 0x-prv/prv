import type { ReactNode } from "react";

/**
 * Shared display classes. Kept free of `tracking-*` so call sites can set
 * their own without two conflicting utilities landing on one element.
 */
export const displayThin = "font-extralight uppercase";
export const displayBlack = "font-black uppercase";

/** Drop-in replacement for the old Anton `display.className`. */
export const display = displayBlack;

export const accentGradient =
  "bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] bg-clip-text text-transparent";

export const metal =
  "bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent";

export function MonoLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`font-mono text-[0.65rem] uppercase tracking-[0.25em] text-zinc-500 ${className}`}
    >
      {children}
    </p>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`font-mono text-[0.65rem] uppercase tracking-[0.25em] text-[color:var(--accent-from)] ${className}`}
    >
      {children}
    </p>
  );
}

/** Heading for a numbered clause on the legal pages. */
export const legalH2 = "text-[1.35rem] font-medium tracking-[-0.03em] text-bone sm:text-[1.6rem]";

/** Card and panel heading, one step below a section header. */
export const cardH3 = `${displayBlack} text-lg uppercase leading-none tracking-[-0.01em] sm:text-xl`;
