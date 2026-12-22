"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The home page is a single screen, so the footer shows on every page but it. */
export function FooterGate({ children }: { children: ReactNode }) {
  return usePathname() === "/" ? null : <>{children}</>;
}
