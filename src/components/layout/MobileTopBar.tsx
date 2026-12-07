"use client";

import { Menu } from "lucide-react";
import { SITE } from "@/lib/constants";

export function MobileTopBar({ onOpen }: { onOpen: () => void }) {
  return (
    <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-white/10 bg-[#0b0a0c]/85 px-4 py-3 backdrop-blur-xl lg:hidden">
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:text-white"
      >
        <Menu className="h-4 w-4" />
      </button>
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-zinc-400">
        {SITE.wordmark}
      </p>
    </header>
  );
}
