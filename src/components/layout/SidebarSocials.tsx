"use client";

import { SOCIALS } from "@/lib/constants";

export function SidebarSocials({ collapsed }: { collapsed: boolean }) {
  return (
    <div
      className={`flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 ${
        collapsed ? "flex-col" : "justify-between"
      }`}
    >
      {SOCIALS.map((social) => {
        const Icon = social.icon;
        const isExternal = social.href.startsWith("http");
        return (
          <a
            key={social.label}
            href={social.href}
            aria-label={social.label}
            title={social.label}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent-from)]"
          >
            <Icon className="h-3.5 w-3.5" />
          </a>
        );
      })}
    </div>
  );
}
