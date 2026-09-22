"use client";

import { Anton } from "next/font/google";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Briefcase,
  User,
  FolderKanban,
  Workflow,
  Mail,
} from "lucide-react";

const display = Anton({ subsets: ["latin"], weight: "400" });

const navItems = [
  { label: "Home", href: "/", icon: Home, accent: "#22d3ee" },
  { label: "Services", href: "/services", icon: Briefcase, accent: "#f59e0b" },
  { label: "About", href: "/about", icon: User, accent: "#22d3ee" },
  { label: "Projects", href: "/projects", icon: FolderKanban, accent: "#f59e0b" },
  { label: "Process", href: "/process", icon: Workflow, accent: "#22d3ee" },
  { label: "Contact", href: "/contact", icon: Mail, accent: "#f59e0b" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* desktop / tablet top navbar */}
      <header className="fixed inset-x-0 top-3 z-50 hidden justify-center px-3 sm:top-5 sm:px-6 lg:flex">
        <div className="flex w-full max-w-4xl items-center gap-6 rounded-full border border-white/10 bg-zinc-950/60 px-6 py-3 shadow-2xl shadow-black/40 backdrop-blur-2xl">
          <Link
            href="/"
            className={`${display.className} shrink-0 text-lg uppercase tracking-tight text-white`}
            aria-label="PRV Web Design home"
          >
            PRV<span className="text-zinc-500">.</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="relative flex flex-1 items-center justify-between"
          >
            <div className="pointer-events-none absolute inset-x-6 top-1/2 h-px -translate-y-1/2 bg-white/10" />

            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                  className="group relative z-10 flex flex-col items-center gap-1.5"
                  style={{ "--item-accent": item.accent } as React.CSSProperties}
                >
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-zinc-950 text-zinc-400 transition-all duration-300 ease-out group-hover:scale-125 group-hover:border-[var(--item-accent)]/60 group-hover:bg-[var(--item-accent)]/15 group-hover:text-[var(--item-accent)]"
                    style={
                      isActive
                        ? {
                            borderColor: item.accent,
                            backgroundColor: `color-mix(in oklab, ${item.accent} 25%, transparent)`,
                            color: item.accent,
                          }
                        : undefined
                    }
                  >
                    <Icon className="h-4 w-4" />
                  </span>

                  <span className="absolute -bottom-5 whitespace-nowrap text-[0.65rem] font-medium text-zinc-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            className="ml-auto inline-flex shrink-0 items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-zinc-200"
          >
            Let&apos;s Talk
          </Link>
        </div>
      </header>

      {/* mobile top bar: logo only */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-4 lg:hidden">
        <Link
          href="/"
          className={`${display.className} text-base uppercase tracking-tight text-white`}
          aria-label="PRV Web Design home"
        >
          PRV<span className="text-zinc-500">.</span>
        </Link>

        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-zinc-200"
        >
          Let&apos;s Talk
        </Link>
      </header>

      {/* mobile bottom dock nav */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 lg:hidden"
      >
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/80 px-2 py-2 shadow-2xl shadow-black/50 backdrop-blur-2xl">
          {navItems
            .filter((item) => item.label !== "Contact")
            .map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-transparent text-zinc-400 transition-all duration-300"
                  style={
                    isActive
                      ? {
                          borderColor: item.accent,
                          backgroundColor: `color-mix(in oklab, ${item.accent} 20%, transparent)`,
                          color: item.accent,
                        }
                      : undefined
                  }
                >
                  <Icon className="h-5 w-5" />
                </Link>
              );
            })}
        </div>
      </nav>
    </>
  );
}
