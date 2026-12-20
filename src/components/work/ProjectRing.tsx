"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type WheelEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Arrow } from "@/components/site/Arrow";
import { projects } from "@/lib/projects";
import { CasePanel } from "./CasePanel";
import { RING_DEFAULTS, type RingSettings } from "./ringSettings";

const EASE = [0.16, 1, 0.3, 1] as const;
const N = projects.length;
/** Idle time after a drag, key press or click before auto-spin picks up again. */
const RESUME_MS = 5000;
const DRAG_THRESHOLD = 6;

const RingTweaks =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("./RingTweaks"), { ssr: false, loading: () => null })
    : null;

const mod = (n: number, m: number) => ((n % m) + m) % m;
/** Signed distance from `pos` to card `i`, wrapped into [-N/2, N/2). */
const wrapOffset = (i: number, pos: number) => mod(i - pos + N / 2, N) - N / 2;
const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

type Geometry = { w: number; h: number; r: number; stepDeg: number; pxPerCard: number; perspective: number };

function geometry(s: RingSettings, containerW: number | null): Geometry {
  const w = Math.round(Math.min(s.cardWidth, containerW ? containerW * 0.6 : s.cardWidth));
  const k = w / s.cardWidth;
  const r = s.radius * k;
  const chord = w * (1 + s.spacing);
  const stepDeg = (2 * Math.asin(Math.min(1, chord / (2 * r))) * 180) / Math.PI;
  return { w, h: Math.round(w * s.cardRatio), r, stepDeg, pxPerCard: chord, perspective: s.perspective * Math.max(0.6, k) };
}

/** Transform, opacity and shade for a card sitting `off` cards from the centre. */
function cardStyle(off: number, g: Geometry, edgeFade: number) {
  const t = Math.min(1, Math.abs(off) / (N / 2));
  // Always fully hidden at the back so the wrap-around jump is never seen.
  const opacity = (1 - smoothstep(0.72, 0.98, t)) * (1 - edgeFade * 0.55 * Math.pow(t, 1.2));
  return {
    transform: `translate(-50%, -50%) rotateY(${off * g.stepDeg}deg) translateZ(${g.r}px) scale(${1 - 0.1 * t})`,
    opacity,
    shade: edgeFade * 0.75 * t,
  };
}

/**
 * The work index as a curved ring of portrait cards turning around a vertical
 * axis. The centre card faces the viewer; side cards turn away, shrink and
 * fade towards the edges. It spins on its own until someone hovers, drags,
 * swipes or uses the arrow keys; clicking a side card brings it to the
 * centre, clicking the centre card opens its case below.
 */
export function ProjectRing() {
  const reduce = useReducedMotion() ?? false;
  const [settings, setSettings] = useState<RingSettings>(RING_DEFAULTS);
  const [containerW, setContainerW] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);

  const g = geometry(settings, containerW);

  // Everything the animation loop reads lives in one mutable object so the
  // loop never re-renders React; only the active index goes through state.
  const m = useRef({
    pos: 0,
    target: 0 as number | null,
    activeShown: 0,
    hover: false,
    focus: false,
    open: false,
    visible: true,
    holdUntil: 0,
    drag: null as null | {
      id: number;
      startX: number;
      startPos: number;
      moved: boolean;
      lastX: number;
      lastT: number;
      vel: number;
    },
    suppressClick: false,
    wheel: 0,
    wheelAt: 0,
    g,
    settings,
    reduce,
  });
  useLayoutEffect(() => {
    m.current.g = g;
    m.current.settings = settings;
    m.current.reduce = reduce;
    m.current.open = open !== null;
  });

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setContainerW(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => {
      m.current.visible = entry.isIntersecting;
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The animation loop: auto-spin, easing to the target card, and writing
  // each card's transform straight to the DOM.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const s = m.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!s.visible) return;

      const spinning =
        s.settings.autoSpin && !s.reduce && !s.hover && !s.focus && !s.open && !s.drag && now > s.holdUntil;

      if (s.drag?.moved) {
        // Position is set directly by the pointer.
      } else if (spinning) {
        s.target = null;
        s.pos += s.settings.spinSpeed * dt;
      } else {
        if (s.target === null) s.target = Math.round(s.pos);
        const k = s.reduce ? 1 : 1 - Math.exp(-dt * 9);
        s.pos += (s.target - s.pos) * k;
        if (Math.abs(s.target - s.pos) < 0.0005) s.pos = s.target;
      }

      for (let i = 0; i < N; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const c = cardStyle(wrapOffset(i, s.pos), s.g, s.settings.edgeFade);
        el.style.transform = c.transform;
        el.style.opacity = c.opacity.toFixed(3);
        el.style.setProperty("--shade", c.shade.toFixed(3));
        el.style.pointerEvents = c.opacity < 0.12 ? "none" : "auto";
        el.style.visibility = c.opacity < 0.005 ? "hidden" : "visible";
      }

      const a = mod(Math.round(s.pos), N);
      if (a !== s.activeShown) {
        s.activeShown = a;
        setActive(a);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const hold = () => {
    m.current.holdUntil = performance.now() + RESUME_MS;
  };

  const goBy = useCallback((delta: number) => {
    const s = m.current;
    s.target = (s.target ?? Math.round(s.pos)) + delta;
    hold();
    return mod(s.target, N);
  }, []);

  const goTo = useCallback((i: number) => {
    const s = m.current;
    const base = s.target ?? Math.round(s.pos);
    s.target = base + Math.round(wrapOffset(i, base));
    hold();
  }, []);

  const focusCard = (i: number) => cardRefs.current[i]?.focus({ preventScroll: true });

  const onCardClick = (i: number) => {
    const s = m.current;
    if (s.suppressClick) return;
    const centred = mod(s.target ?? Math.round(s.pos), N);
    if (i === centred) {
      setOpen((cur) => (cur === projects[i].slug ? null : projects[i].slug));
      hold();
    } else {
      goTo(i);
      // Keep an open case in step with the card that is now in front.
      setOpen((cur) => (cur ? projects[i].slug : cur));
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = goBy(1);
    else if (e.key === "ArrowLeft") next = goBy(-1);
    else if (e.key === "Home") {
      goTo(0);
      next = 0;
    } else if (e.key === "End") {
      goTo(N - 1);
      next = N - 1;
    } else if (e.key === "Escape" && open) {
      setOpen(null);
      return;
    }
    if (next === null) return;
    e.preventDefault();
    const idx = next;
    focusCard(idx);
    setOpen((cur) => (cur ? projects[idx].slug : cur));
  };

  // Dragging and swiping. Capture only starts once the pointer has really
  // moved, so a plain click still lands on the card under it.
  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const s = m.current;
    s.drag = {
      id: e.pointerId,
      startX: e.clientX,
      startPos: s.target ?? s.pos,
      moved: false,
      lastX: e.clientX,
      lastT: performance.now(),
      vel: 0,
    };
  };

  const onPointerMove = (e: PointerEvent) => {
    const s = m.current;
    const d = s.drag;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    if (!d.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      d.moved = true;
      // Start from wherever the ring is now, so the first frame doesn't jump.
      d.startX = e.clientX;
      d.startPos = s.pos;
      s.target = null;
      stageRef.current?.setPointerCapture(e.pointerId);
    }
    const now = performance.now();
    const dtMs = Math.max(1, now - d.lastT);
    // Velocity in cards per second, smoothed.
    const v = -((e.clientX - d.lastX) / s.g.pxPerCard) / (dtMs / 1000);
    d.vel = d.vel * 0.7 + v * 0.3;
    d.lastX = e.clientX;
    d.lastT = now;
    s.pos = d.startPos - dx / s.g.pxPerCard;
  };

  const endDrag = (e: PointerEvent) => {
    const s = m.current;
    const d = s.drag;
    if (!d || d.id !== e.pointerId) return;
    s.drag = null;
    if (!d.moved) return;
    const fling = Math.max(-2.5, Math.min(2.5, d.vel * 0.22));
    s.target = Math.round(s.pos + fling);
    s.suppressClick = true;
    setTimeout(() => (s.suppressClick = false), 0);
    hold();
    setOpen((cur) => (cur ? projects[mod(s.target ?? 0, N)].slug : cur));
  };

  // Sideways trackpad scrolling steps through the cards.
  const onWheel = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const s = m.current;
    const now = performance.now();
    if (now - s.wheelAt > 300) s.wheel = 0;
    s.wheelAt = now;
    s.wheel += e.deltaX;
    if (Math.abs(s.wheel) > 60) {
      const next = goBy(Math.sign(s.wheel));
      s.wheel = 0;
      setOpen((cur) => (cur ? projects[next].slug : cur));
    }
  };

  const toggleActive = () => {
    setOpen((cur) => (cur === projects[active].slug ? null : projects[active].slug));
    goTo(active);
  };

  const openProject = open ? projects.find((p) => p.slug === open) ?? null : null;

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    }, 250);
    return () => clearTimeout(t);
  }, [open, reduce]);

  const stageH = Math.round(g.h * 1.18 + 96);
  const current = projects[active];

  return (
    <div>
      <div
        className="relative overflow-hidden rounded-[1.5rem] border border-[color:var(--line)]"
        style={{
          background:
            "radial-gradient(120% 95% at 50% 38%, #c9562e 0%, #a8431f 38%, #6e2a12 72%, #2a0f07 100%)",
        }}
      >
        <div className="relative flex items-center justify-between px-5 pt-5 text-[0.8rem] text-[#fff3ea]/75 sm:px-7 sm:pt-6">
          <span>
            {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </span>
          <span className="hidden sm:inline">Drag, swipe or use the arrow keys</span>
          <span className="sm:hidden">Swipe to browse</span>
        </div>

        <div
          ref={stageRef}
          role="group"
          aria-roledescription="carousel"
          aria-label="Projects"
          className="relative select-none outline-none"
          style={{ height: stageH, perspective: g.perspective, touchAction: "pan-y" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") m.current.hover = true;
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") m.current.hover = false;
          }}
          onFocus={() => (m.current.focus = true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) m.current.focus = false;
          }}
          onKeyDown={onKeyDown}
          onWheel={onWheel}
        >
          <div
            className="absolute left-1/2 top-1/2"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${settings.tilt}deg) translateZ(${-g.r}px)`,
            }}
          >
            {projects.map((p, i) => {
              const initial = cardStyle(wrapOffset(i, 0), g, settings.edgeFade);
              const isActive = i === active;
              return (
                <button
                  key={p.slug}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-label={`${p.title}, ${p.kind}. ${i + 1} of ${N}.${isActive ? " Press Enter to open." : ""}`}
                  aria-current={isActive ? "true" : undefined}
                  aria-expanded={isActive ? open === p.slug : undefined}
                  aria-controls={isActive && open === p.slug ? "project-case" : undefined}
                  data-cursor="view"
                  data-cursor-label={isActive ? (open === p.slug ? "Close" : "Open") : "View"}
                  onClick={() => onCardClick(i)}
                  draggable={false}
                  className="group absolute left-0 top-0 flex flex-col overflow-hidden rounded-[1.1rem] p-2.5 text-left outline-none will-change-transform [backface-visibility:hidden] focus-visible:ring-2 focus-visible:ring-[#fff3ea]"
                  style={
                    {
                      width: g.w,
                      height: g.h,
                      background: p.tone.bg,
                      color: p.tone.ink,
                      transform: initial.transform,
                      opacity: initial.opacity,
                      "--shade": initial.shade,
                      boxShadow: isActive
                        ? `0 0 0 1.5px ${p.tone.accent}, 0 40px 80px -24px rgba(0,0,0,0.65), 0 0 60px -10px ${p.tone.accent}66`
                        : "0 30px 60px -28px rgba(0,0,0,0.6)",
                      transition: "box-shadow 0.6s var(--ease-out-expo)",
                    } as CSSProperties
                  }
                >
                  <span className="flex items-center justify-between px-1 pb-2 pt-0.5 text-[0.68rem] opacity-70">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span className="truncate pl-3">{p.kind}</span>
                  </span>
                  <span className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[0.75rem] bg-black/20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.poster}
                      alt=""
                      draggable={false}
                      loading={i < 3 || i > N - 3 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="flex min-h-0 flex-1 flex-col px-1 pt-3">
                    <span className="block text-[1.05rem] font-medium leading-[1.1] tracking-[-0.03em]">{p.title}</span>
                    <span className="mt-1.5 line-clamp-3 text-[0.78rem] leading-snug opacity-70">{p.summary}</span>
                    <span className="mt-auto flex items-center justify-between gap-2 pt-2">
                      <span className="truncate text-[0.68rem] opacity-60">{p.stack.slice(0, 2).join(" · ")}</span>
                      <span
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45"
                        style={{ background: p.tone.accent, color: p.tone.bg }}
                      >
                        <Arrow className="h-2.5 w-2.5" />
                      </span>
                    </span>
                  </span>
                  {/* Darkens cards as they turn away from the viewer. */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[inherit] bg-black"
                    style={{ opacity: "var(--shade)" }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative flex items-center justify-between gap-4 px-3 pb-3 sm:px-4 sm:pb-4">
          <RingButton label="Previous project" onClick={() => {
            const next = goBy(-1);
            setOpen((cur) => (cur ? projects[next].slug : cur));
          }}>
            <Arrow className="h-3 w-3 -rotate-[135deg]" />
          </RingButton>

          <div className="min-w-0 text-center text-[#fff3ea]">
            <p className="truncate text-[clamp(1.05rem,2.2vw,1.35rem)] font-medium tracking-[-0.03em]">
              {current.title}
            </p>
            <button
              type="button"
              onClick={toggleActive}
              aria-expanded={open === current.slug}
              aria-controls="project-case"
              className="mt-0.5 text-[0.82rem] text-[#fff3ea]/75 underline-offset-4 hover:underline"
            >
              {open === current.slug ? "Close case" : "Open case"}
            </button>
          </div>

          <RingButton label="Next project" onClick={() => {
            const next = goBy(1);
            setOpen((cur) => (cur ? projects[next].slug : cur));
          }}>
            <Arrow className="h-3 w-3 rotate-45" />
          </RingButton>
        </div>
      </div>

      <div ref={panelRef} id="project-case" role="region" aria-label={openProject ? `${openProject.title} case` : "Project case"}>
        <AnimatePresence mode="wait" initial={false}>
          {openProject ? (
            <motion.div
              key={openProject.slug}
              initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="pt-4">
                <CasePanel project={openProject} />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {RingTweaks ? <RingTweaks onChange={setSettings} /> : null}
    </div>
  );
}

function RingButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#fff3ea]/30 text-[#fff3ea] transition-colors duration-300 hover:bg-[#fff3ea]/10"
    >
      {children}
    </button>
  );
}
