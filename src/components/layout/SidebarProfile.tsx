"use client";

import { BadgeCheck } from "lucide-react";
import { SITE } from "@/lib/constants";

/**
 * Avatar is a CSS crop of the shared 1024px WebP (55KB) rather than a second
 * asset - background-position keeps the face centred at any size.
 */
export function SidebarProfile({ collapsed }: { collapsed: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}
    >
      <div className="relative shrink-0">
        <div
          role="img"
          aria-label={SITE.name}
          className="h-11 w-11 rounded-full border border-white/15 bg-zinc-900 bg-no-repeat"
          style={{
            backgroundImage: `url(${SITE.avatar})`,
            backgroundSize: "370%",
            backgroundPosition: "61% 18%",
          }}
        />
        <BadgeCheck
          aria-hidden
          className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full bg-[#0b0a0c] text-[color:var(--accent-from)]"
        />
      </div>

      {!collapsed && (
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">
            {SITE.name}
          </p>
          <p className="truncate font-mono text-[0.6rem] uppercase tracking-[0.18em] text-zinc-500">
            {SITE.subtitle}
          </p>
        </div>
      )}
    </div>
  );
}
