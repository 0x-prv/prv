"use client";

import { createElement, useCallback, type ReactNode } from "react";

type Props = {
  as?: "div" | "h1" | "h2" | "h3" | "p" | "span" | "section" | "ul";
  className?: string;
  children: ReactNode;
  /** Fraction of the element that must be visible before it plays. */
  amount?: number;
  id?: string;
};

/**
 * Adds `is-in` once the element scrolls into view, which plays every
 * `.reveal-line` mask inside it. One observer per block, then disconnects.
 */
export function Reveal({ as = "div", className = "", children, amount = 0.25, id }: Props) {
  // Callback ref with cleanup (React 19): observe on mount, disconnect on unmount.
  const ref = useCallback(
    (el: HTMLElement | null) => {
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: amount }
    );
    io.observe(el);
    return () => io.disconnect();
    },
    [amount]
  );

  return createElement(as, { ref, className, id }, children);
}
