"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_GROUPS, type NavItem } from "@/lib/constants";

type Props = {
  collapsed: boolean;
  pathname: string;
  projectCount: number;
};

function isActive(pathname: string, item: NavItem) {
  if (item.external) return false;
  if (item.href === "/") return pathname === "/";
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function SidebarNav({ collapsed, pathname, projectCount }: Props) {
  return (
    <nav aria-label="Primary" className="flex flex-col gap-6">
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          {!collapsed && (
            <p className="px-3 pb-1 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-zinc-600">
              {group.label}
            </p>
          )}

          {group.items.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item);
            const badge = item.badge === "projects" ? projectCount : undefined;

            const inner = (
              <>
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    active
                      ? "text-[color:var(--accent-from)]"
                      : "text-zinc-500 group-hover:text-white"
                  }`}
                />
                {!collapsed && (
                  <span className="flex-1 truncate text-left">{item.label}</span>
                )}
                {!collapsed && badge !== undefined && (
                  <span className="rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.6rem] text-zinc-400">
                    {badge}
                  </span>
                )}
                {!collapsed && item.external && (
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600" />
                )}
              </>
            );

            const className = `group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent-from)] ${
              collapsed ? "justify-center" : ""
            } ${
              active
                ? "bg-white/[0.06] font-medium text-[color:var(--accent-from)]"
                : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
            }`;

            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={collapsed ? item.label : undefined}
                  className={className}
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                title={collapsed ? item.label : undefined}
                className={className}
              >
                {inner}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
