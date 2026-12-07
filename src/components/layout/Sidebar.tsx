"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { LEGAL_LINKS, SITE } from "@/lib/constants";
import { MobileTopBar } from "./MobileTopBar";
import { SidebarNav } from "./SidebarNav";
import { SidebarProfile } from "./SidebarProfile";
import { SidebarSocials } from "./SidebarSocials";
import { useSidebarState } from "./useSidebarState";

const EXPANDED = 270;
const COLLAPSED = 76;
const INSET = 16;
const FOCUSABLE =
  'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';

type PanelProps = {
  collapsed: boolean;
  pathname: string;
  projectCount: number;
};

function SidebarPanel({ collapsed, pathname, projectCount }: PanelProps) {
  return (
      <div className="flex h-full flex-col gap-6 overflow-y-auto rounded-2xl border border-white/10 bg-[#111] p-4">
        <SidebarProfile collapsed={collapsed} />
        <SidebarSocials collapsed={collapsed} />
        <SidebarNav
          collapsed={collapsed}
          pathname={pathname}
          projectCount={projectCount}
        />

        <div className="mt-auto flex flex-col gap-2 pt-4">
          {!collapsed && (
            <>
              <nav className="flex flex-wrap gap-x-3 gap-y-1">
                {LEGAL_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-zinc-600 transition-colors hover:text-zinc-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-zinc-700">
                {"\u00A9"} {SITE.wordmark}
              </p>
            </>
          )}
        </div>
      </div>
    );
}

export function Sidebar({ projectCount }: { projectCount: number }) {
  const { collapsed, toggleCollapsed, open, setOpen, pathname } =
    useSidebarState();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Content offset lives in a CSS var so the server-rendered <main> can react
  // to a client-only collapse state without re-rendering the tree.
  useEffect(() => {
    const width = (collapsed ? COLLAPSED : EXPANDED) + INSET * 2;
    document.documentElement.style.setProperty("--sidebar-w", `${width}px`);
  }, [collapsed]);

  // Trap focus inside the drawer while it is open.
  useEffect(() => {
    if (!open) return;
    const node = drawerRef.current;
    if (!node) return;

    node.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const items = Array.from(
        node.querySelectorAll<HTMLElement>(FOCUSABLE)
      ).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    node.addEventListener("keydown", onKey);
    return () => node.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <MobileTopBar onOpen={() => setOpen(true)} />

      {/* Desktop rail */}
      <aside
        className="fixed bottom-4 left-4 top-4 z-40 hidden transition-[width] duration-300 ease-out lg:block"
        style={{ width: collapsed ? COLLAPSED : EXPANDED }}
      >
        <SidebarPanel collapsed={collapsed} pathname={pathname} projectCount={projectCount} />
        <button
          type="button"
          onClick={toggleCollapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          className="absolute -right-3 top-8 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-[#191919] text-zinc-400 shadow-lg transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent-from)]"
        >
          {collapsed ? (
            <PanelLeftOpen className="h-3 w-3" />
          ) : (
            <PanelLeftClose className="h-3 w-3" />
          )}
        </button>
      </aside>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          open ? "" : "pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className={`absolute bottom-3 left-3 top-3 w-[min(280px,82vw)] transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-[110%]"
          }`}
        >
          <SidebarPanel collapsed={false} pathname={pathname} projectCount={projectCount} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}
