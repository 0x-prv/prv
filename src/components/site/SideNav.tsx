"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { IconType } from "react-icons";
import { useReducedMotion } from "framer-motion";
import {
  LuArrowUpRight,
  LuFileText,
  LuEye,
  LuFolderOpen,
  LuHeart,
  LuHouse,
  LuLayers,
  LuLayoutGrid,
  LuMail,
  LuPanelLeftClose,
  LuPanelLeftOpen,
  LuUser,
  LuWorkflow,
} from "react-icons/lu";
import { SECTION_NAV, SITE, SOCIALS } from "@/lib/constants";

type Stats = { visits: number; likes: number; liked: boolean };

const AVATAR = "/images/profile/prince-profile.webp";
type SectionId = (typeof SECTION_NAV)[number]["id"];

const ICONS: Record<SectionId, IconType> = {
  home: LuHouse,
  work: LuFolderOpen,
  services: LuLayers,
  process: LuWorkflow,
  about: LuUser,
  contact: LuMail,
};

/** Sections in small groups, split by rules. */
const GROUPS: SectionId[][] = [
  ["home", "work"],
  ["services", "process"],
  ["about", "contact"],
];

const labelOf = (id: SectionId) => SECTION_NAV.find((s) => s.id === id)?.label ?? id;
const hrefFor = (id: SectionId) => (id === "home" ? "/" : `/#${id}`);

type GoFn = (id: SectionId) => (e: React.MouseEvent<HTMLAnchorElement>) => void;

/* Desktop preference: rail collapsed or open, remembered across visits.
   The layout's inline script applies it to <html> before first paint. */
const RAIL_KEY = "prv-rail";
const RAIL_EVENT = "prv-rail-change";
function subscribeRail(cb: () => void) {
  window.addEventListener(RAIL_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(RAIL_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
function readRail() {
  try {
    return localStorage.getItem(RAIL_KEY) === "collapsed";
  } catch {
    return false;
  }
}
function writeRail(collapsed: boolean) {
  try {
    localStorage.setItem(RAIL_KEY, collapsed ? "collapsed" : "open");
  } catch {}
  document.documentElement.dataset.rail = collapsed ? "collapsed" : "open";
  window.dispatchEvent(new Event(RAIL_EVENT));
}

const DESKTOP = "(min-width: 1024px)";
function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * Side navigation, always on the left edge. Open, it shows the portrait,
 * name, socials and the sections of the one-page home with the one in view
 * highlighted; the toggle folds it into a slim rail of icons. On desktop
 * the page makes room for it and the choice is remembered; on smaller
 * screens the rail stays slim and opens over the page.
 */
export function SideNav() {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const onHome = pathname === "/";
  const [active, setActive] = useState<SectionId>("home");
  const [drawer, setDrawer] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [liking, setLiking] = useState(false);
  const collapsed = useSyncExternalStore(subscribeRail, readRail, () => false);
  const desktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => true,
  );
  const expanded = desktop ? !collapsed : drawer;

  // Close the drawer on route change (derived during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setDrawer(false);
  }

  // Count this visit (once a day per visitor, server side) and show the total.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/visits", { method: "POST" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { count: number | null; likes: number | null; liked: boolean } | null) => {
        if (!cancelled && typeof d?.count === "number") {
          setStats({ visits: d.count, likes: d.likes ?? 0, liked: d.liked });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Tap to love: update at once, then settle on the server's answer.
  const toggleLike = () => {
    if (!stats || liking) return;
    const before = stats;
    setStats({ ...before, liked: !before.liked, likes: Math.max(0, before.likes + (before.liked ? -1 : 1)) });
    setLiking(true);
    fetch("/api/likes", { method: "POST" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { likes: number | null; liked: boolean }) => {
        if (typeof d.likes === "number") setStats((cur) => (cur ? { ...cur, likes: d.likes as number, liked: d.liked } : cur));
        else setStats(before);
      })
      .catch(() => setStats(before))
      .finally(() => setLiking(false));
  };

  // Scroll spy: the last section whose top has passed 40% of the viewport.
  useEffect(() => {
    if (!onHome) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const line = window.innerHeight * 0.4;
      let current: SectionId = "home";
      for (const s of SECTION_NAV) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      if (window.scrollY >= max - 4) current = SECTION_NAV[SECTION_NAV.length - 1].id;
      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [onHome]);

  // Escape closes the drawer on small screens.
  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  const toggle = () => {
    if (desktop) writeRail(!collapsed);
    else setDrawer((v) => !v);
  };

  /** On the home page, glide to the section; elsewhere, go home to it. */
  const go: GoFn = (id) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setDrawer(false);
    if (!onHome) {
      router.push(hrefFor(id));
      return;
    }
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    if (id === "home") window.scrollTo({ top: 0, behavior });
    else document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
    history.replaceState(null, "", id === "home" ? "/" : `#${id}`);
  };

  const current = onHome ? active : null;

  return (
    <>
      {/* Small screens: dim the page while the drawer is open over it. */}
      {drawer && !desktop ? (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setDrawer(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] lg:hidden"
        />
      ) : null}

      <aside
        id="site-nav"
        aria-label="Site"
        className={`fixed inset-y-0 left-0 z-50 overflow-hidden border-r border-[color:var(--line)] bg-[#0b0b0d] transition-[width,box-shadow] duration-500 ease-[var(--ease-out-expo)] lg:w-[var(--rail-w)] lg:shadow-none ${
          drawer ? "w-[17.5rem] shadow-[24px_0_60px_-20px_rgb(0_0_0/0.8)]" : "w-[var(--rail-mini)]"
        }`}
      >
        {expanded ? (
          <Full current={current} pathname={pathname} go={go} stats={stats} onLike={toggleLike} onToggle={toggle} />
        ) : (
          <Mini current={current} pathname={pathname} go={go} onToggle={toggle} />
        )}
      </aside>
    </>
  );
}

const itemBase = "group flex items-center rounded-xl text-[0.95rem] transition-colors duration-300";
const idle = "text-mist hover:bg-white/[0.04] hover:text-bone";
const on = "bg-white/[0.07] font-medium text-bone";
const iconCls = "h-[1.15rem] w-[1.15rem] shrink-0";

function ToggleButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const Icon = open ? LuPanelLeftClose : LuPanelLeftOpen;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="site-nav"
      aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
      title={open ? "Collapse sidebar" : "Expand sidebar"}
      data-cursor="hover"
      className="grid h-9 w-9 place-items-center rounded-lg text-mist transition-colors duration-300 hover:bg-white/[0.06] hover:text-bone"
    >
      <Icon className="h-[1.15rem] w-[1.15rem]" />
    </button>
  );
}

/** The open sidebar: portrait, name, socials and labelled links. */
function Full({
  current,
  pathname,
  go,
  stats,
  onLike,
  onToggle,
}: {
  current: SectionId | null;
  pathname: string;
  go: GoFn;
  stats: Stats | null;
  onLike: () => void;
  onToggle: () => void;
}) {
  const item = `${itemBase} gap-3.5 px-3.5 py-2.5`;
  return (
    <div className="relative flex h-full w-[17.5rem] flex-col overflow-y-auto px-6 pb-6 pt-10">
      <div className="absolute right-3 top-3">
        <ToggleButton open onToggle={onToggle} />
      </div>

      <Link href="/" onClick={go("home")} aria-label={`${SITE.fullName}, home`} className="mx-auto block rounded-full">
        <Avatar size="h-24 w-24" />
      </Link>

      <p className="mt-5 text-balance text-center text-[1.15rem] font-semibold leading-tight tracking-[-0.03em] text-bone">
        {SITE.fullName}
      </p>
      <p className="mt-1.5 text-center text-[0.82rem] text-mist">
        @{SITE.githubUsername} · Manila, PH
      </p>

      {stats ? <StatsRow stats={stats} onLike={onLike} /> : null}

      <ul className="mt-6 flex justify-center gap-2.5">
        {SOCIALS.map((s) => {
          const Icon = s.icon;
          const external = s.href.startsWith("http");
          return (
            <li key={s.label}>
              <a
                href={s.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={s.label}
                data-cursor="hover"
                className="grid h-11 w-11 place-items-center rounded-full border border-[color:var(--line-strong)] bg-white/[0.03] text-bone/85 transition-[background-color,color,border-color] duration-300 hover:border-ember/60 hover:bg-ember/10 hover:text-bone"
              >
                <Icon className="h-[1.1rem] w-[1.1rem]" />
              </a>
            </li>
          );
        })}
      </ul>

      <nav aria-label="Sections" className="mt-7 border-t border-[color:var(--line)] pt-4">
        {GROUPS.map((group, gi) => (
          <ul key={gi} className={gi > 0 ? "mt-3 border-t border-[color:var(--line)] pt-3" : undefined}>
            {group.map((id) => {
              const Icon = ICONS[id];
              const isActive = current === id;
              return (
                <li key={id}>
                  <Link
                    href={hrefFor(id)}
                    onClick={go(id)}
                    aria-current={isActive ? "location" : undefined}
                    data-cursor="hover"
                    className={`${item} ${isActive ? on : idle}`}
                  >
                    <Icon aria-hidden className={`${iconCls} ${isActive ? "text-ember" : ""}`} />
                    {labelOf(id)}
                  </Link>
                </li>
              );
            })}
          </ul>
        ))}

        <ul className="mt-3 border-t border-[color:var(--line)] pt-3">
          <li>
            <Link
              href="/projects"
              aria-current={pathname === "/projects" ? "page" : undefined}
              data-cursor="hover"
              className={`${item} ${pathname === "/projects" ? on : idle}`}
            >
              <LuLayoutGrid aria-hidden className={iconCls} />
              All projects
            </Link>
          </li>
          <li>
            <a href={SITE.resume} target="_blank" rel="noopener noreferrer" data-cursor="hover" className={`${item} ${idle}`}>
              <LuFileText aria-hidden className={iconCls} />
              Résumé
              <LuArrowUpRight
                aria-hidden
                className="ml-auto h-4 w-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </a>
          </li>
        </ul>
      </nav>

      <p className="mt-auto border-t border-[color:var(--line)] pt-5 text-[0.75rem] leading-relaxed text-mist">
        © {new Date().getFullYear()}
        <br />
        {SITE.fullName}. All rights reserved.
      </p>
    </div>
  );
}

/** The folded rail: portrait, toggle and one icon per link. */
function Mini({
  current,
  pathname,
  go,
  onToggle,
}: {
  current: SectionId | null;
  pathname: string;
  go: GoFn;
  onToggle: () => void;
}) {
  const item = `${itemBase} h-11 w-11 justify-center`;
  return (
    <div className="flex h-full w-[var(--rail-mini)] flex-col items-center overflow-y-auto pb-5 pt-5">
      <Link href="/" onClick={go("home")} aria-label={`${SITE.fullName}, home`} className="block rounded-full">
        <Avatar size="h-11 w-11" />
      </Link>
      <div className="mt-3">
        <ToggleButton open={false} onToggle={onToggle} />
      </div>

      <nav aria-label="Sections" className="mt-3 w-full border-t border-[color:var(--line)] pt-3">
        {GROUPS.map((group, gi) => (
          <ul
            key={gi}
            className={`flex flex-col items-center gap-1 ${gi > 0 ? "mt-2 border-t border-[color:var(--line)] pt-2" : ""}`}
          >
            {group.map((id) => {
              const Icon = ICONS[id];
              const isActive = current === id;
              return (
                <li key={id}>
                  <Link
                    href={hrefFor(id)}
                    onClick={go(id)}
                    aria-label={labelOf(id)}
                    title={labelOf(id)}
                    aria-current={isActive ? "location" : undefined}
                    data-cursor="hover"
                    className={`${item} ${isActive ? on : idle}`}
                  >
                    <Icon aria-hidden className={`${iconCls} ${isActive ? "text-ember" : ""}`} />
                  </Link>
                </li>
              );
            })}
          </ul>
        ))}
        <ul className="mt-2 flex flex-col items-center gap-1 border-t border-[color:var(--line)] pt-2">
          <li>
            <Link
              href="/projects"
              aria-label="All projects"
              title="All projects"
              aria-current={pathname === "/projects" ? "page" : undefined}
              data-cursor="hover"
              className={`${item} ${pathname === "/projects" ? on : idle}`}
            >
              <LuLayoutGrid aria-hidden className={iconCls} />
            </Link>
          </li>
          <li>
            <a
              href={SITE.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Résumé"
              title="Résumé"
              data-cursor="hover"
              className={`${item} ${idle}`}
            >
              <LuFileText aria-hidden className={iconCls} />
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

/** Round portrait inside a thin brand-gradient ring. */
function Avatar({ size }: { size: string }) {
  return (
    <span className={`brand-gradient relative block shrink-0 rounded-full p-[2px] ${size}`}>
      <span className="relative block h-full w-full overflow-hidden rounded-full bg-[#141416] ring-2 ring-[#0b0b0d]">
        <Image src={AVATAR} alt="" fill sizes="96px" className="object-cover" priority />
      </span>
    </span>
  );
}

const fmt = (n: number) => n.toLocaleString("en-US");

/** Views and the "tap to love" button, shown once the counters answer. */
function StatsRow({ stats, onLike }: { stats: Stats; onLike: () => void }) {
  const { visits, likes, liked } = stats;
  return (
    <div className="mt-4">
      <p className="flex items-center justify-center gap-3 whitespace-nowrap text-[0.8rem] text-mist" aria-live="polite">
        <span className="inline-flex items-center gap-1.5">
          <LuEye aria-hidden className="h-[0.95rem] w-[0.95rem]" />
          <span className="tabular-nums text-bone">{fmt(visits)}</span> {visits === 1 ? "view" : "views"}
        </span>
        <span aria-hidden className="h-3 w-px bg-[color:var(--line-strong)]" />
        <span className="inline-flex items-center gap-1.5">
          <LuHeart aria-hidden className={`h-[0.95rem] w-[0.95rem] ${liked ? "fill-current text-ember" : ""}`} />
          <span className="tabular-nums text-bone">{fmt(likes)}</span> {likes === 1 ? "love" : "loves"}
        </span>
      </p>
      <button
        type="button"
        onClick={onLike}
        aria-pressed={liked}
        title={liked ? "Tap again to take it back" : "Like this portfolio? Tap to love"}
        data-cursor="hover"
        className={`group mt-3 flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-[0.85rem] transition-[background-color,border-color,color] duration-300 ${
          liked
            ? "border-ember/60 bg-ember/15 text-bone"
            : "border-[color:var(--line-strong)] bg-white/[0.03] text-bone/85 hover:border-ember/60 hover:bg-ember/10 hover:text-bone"
        }`}
      >
        <LuHeart
          key={liked ? "on" : "off"}
          aria-hidden
          className={`h-4 w-4 ${liked ? "like-pop fill-current text-ember" : "group-hover:text-ember"}`}
        />
        {liked ? "Loved, thank you!" : "Tap to love"}
      </button>
    </div>
  );
}
