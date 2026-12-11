"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Arrow } from "@/components/site/Arrow";
import { projects, type Project } from "@/lib/projects";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The work index: an editorial table of projects. On a mouse, a framed
 * preview follows the pointer and slides between projects like a reel; on
 * touch each row shows its own thumbnail. Opening a row unfolds a case panel
 * in that project's colours with the live site and the code.
 */
export function WorkIndex() {
  const [hovered, setHovered] = useState<number | null>(null);
  // Last hovered row, kept so the preview can fade out on the frame it showed.
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState<string | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative" onPointerLeave={() => setHovered(null)}>
      <ul className="border-t border-[color:var(--line)]">
        {projects.map((p, i) => (
          <Row
            key={p.slug}
            project={p}
            index={i}
            isOpen={open === p.slug}
            dimmed={finePointer && hovered !== null && hovered !== i && open === null}
            showThumb={!finePointer}
            onHover={() => {
              setHovered(i);
              setShown(i);
            }}
            onToggle={() => setOpen((cur) => (cur === p.slug ? null : p.slug))}
          />
        ))}
      </ul>
      {finePointer ? <FloatingPreview visible={open === null && hovered !== null} shown={shown} /> : null}
    </div>
  );
}

function Row({
  project: p,
  isOpen,
  dimmed,
  showThumb,
  onHover,
  onToggle,
}: {
  project: Project;
  index: number;
  isOpen: boolean;
  dimmed: boolean;
  showThumb: boolean;
  onHover: () => void;
  onToggle: () => void;
}) {
  const panelId = `case-${p.slug}`;
  const reduce = useReducedMotion();

  return (
    <li className="border-b border-[color:var(--line)]">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onPointerEnter={onHover}
          onFocus={onHover}
          onClick={onToggle}
          data-cursor="view"
          data-cursor-label={isOpen ? "Close" : "Open"}
          className={`group grid w-full grid-cols-[1fr_auto] items-center gap-x-4 py-6 text-left transition-opacity duration-500 sm:py-7 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,0.8fr)_2.5rem] md:gap-x-8 ${
            dimmed ? "opacity-35" : "opacity-100"
          }`}
        >
          <span className="min-w-0">
            <span className="flex items-center gap-4">
              <span
                className={`block text-balance text-[clamp(1.75rem,4vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.045em] text-bone transition-transform duration-700 ease-[var(--ease-out-expo)] ${
                  isOpen ? "translate-x-0" : "md:group-hover:translate-x-4"
                }`}
              >
                {p.title}
              </span>
              <span
                aria-hidden
                className="hidden h-2.5 w-2.5 shrink-0 scale-0 rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-100 md:block"
                style={{ background: p.tone.accent }}
              />
            </span>
            <span className="mt-2 block text-[0.9rem] text-mist md:hidden">{p.kind}</span>
          </span>

          <span className="hidden text-pretty text-[0.95rem] leading-snug text-mist md:block">{p.summary}</span>
          <span className="hidden text-[0.85rem] leading-relaxed text-mist/80 md:block">{p.stack.join(", ")}</span>

          {showThumb ? (
            <span className="relative block h-14 w-20 overflow-hidden rounded-md md:hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
            </span>
          ) : null}

          <span
            aria-hidden
            className={`hidden h-10 w-10 place-items-center rounded-full border border-[color:var(--line-strong)] text-bone transition-transform duration-500 ease-[var(--ease-out-expo)] md:grid ${
              isOpen ? "rotate-[135deg]" : "group-hover:rotate-45"
            }`}
          >
            <Arrow />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            role="region"
            aria-label={`${p.title} case`}
            key="panel"
            initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="overflow-hidden"
          >
            <CasePanel project={p} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

function CasePanel({ project: p }: { project: Project }) {
  const reduce = useReducedMotion();
  return (
    <div className="pb-8 sm:pb-10">
      <div
        className="grid gap-6 overflow-hidden rounded-[1.25rem] p-3 sm:p-4 lg:grid-cols-[1.45fr_1fr] lg:gap-10"
        style={{ background: p.tone.bg, color: p.tone.ink }}
      >
        <motion.div
          className="relative aspect-[16/10] overflow-hidden rounded-[0.9rem] bg-black/20"
          initial={reduce ? false : { clipPath: "inset(12% 12% 12% 12% round 14px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 14px)" }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={p.preview}
            poster={p.poster}
            muted
            loop
            playsInline
            autoPlay={!reduce}
            preload="metadata"
            aria-label={`Screen recording of ${p.title}`}
          />
        </motion.div>

        <motion.div
          className="flex flex-col justify-between gap-8 px-2 pb-3 pt-1 lg:py-6 lg:pr-6"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        >
          <div>
            <p className="text-[0.85rem] opacity-60">{p.kind}</p>
            <p className="mt-3 max-w-[48ch] text-pretty text-[1.1rem] leading-[1.6]">{p.description}</p>
          </div>

          <div>
            <p className="text-[0.8rem] opacity-60">Built with</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-full border px-3 py-1 text-[0.8rem]"
                  style={{ borderColor: `color-mix(in oklab, ${p.tone.ink} 22%, transparent)` }}
                >
                  {s}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-3 rounded-full pl-5 pr-1.5 text-[0.9rem] font-medium transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5"
                style={{ background: p.tone.accent, color: p.tone.bg }}
              >
                Visit live site
                <span className="grid h-8 w-8 place-items-center rounded-full bg-black/15 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45">
                  <Arrow />
                </span>
              </a>
              {p.repo ? (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 items-center gap-3 rounded-full border pl-5 pr-1.5 text-[0.9rem] transition-colors duration-300"
                  style={{ borderColor: `color-mix(in oklab, ${p.tone.ink} 30%, transparent)` }}
                >
                  View code on GitHub
                  <span className="grid h-8 w-8 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45">
                    <Arrow />
                  </span>
                </a>
              ) : (
                <p className="self-center text-[0.8rem] opacity-60">Client project, code is private</p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * A framed reel that trails the pointer. All posters sit in one vertical
 * strip; changing project slides the strip, so moving down the list reads as
 * one continuous cut rather than a flicker. The active project's loop plays
 * on top once it has loaded.
 */
function FloatingPreview({ visible, shown }: { visible: boolean; shown: number }) {
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let raf = 0;
    let prevX = pos.x;
    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const tick = () => {
      const k = reduce ? 1 : 0.12;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      const vel = pos.x - prevX;
      prevX = pos.x;
      const tilt = reduce ? 0 : Math.max(-8, Math.min(8, vel * 0.35));
      if (frame.current) {
        // Sit beside the pointer so the hovered title stays readable; flip near the right edge.
        const side = pos.x > window.innerWidth * 0.58 ? "calc(-100% - 3rem)" : "3rem";
        frame.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(${side}, -50%) rotate(${tilt}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, [reduce]);

  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-30">
      <div ref={frame} className="will-change-transform">
        <div
          className="relative h-[15.5rem] w-[24rem] overflow-hidden rounded-[0.9rem] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] transition-[clip-path,opacity] duration-700 ease-[var(--ease-out-expo)]"
          style={{
            clipPath: visible ? "inset(0% 0% 0% 0% round 14px)" : "inset(50% 50% 50% 50% round 14px)",
            opacity: visible ? 1 : 0,
          }}
        >
          <div
            className="absolute inset-0 transition-transform duration-[900ms] ease-[var(--ease-out-expo)]"
            style={{ transform: `translateY(${-shown * 100}%)` }}
          >
            {projects.map((p, i) => (
              <div key={p.slug} className="absolute inset-x-0 h-full" style={{ top: `${i * 100}%`, background: p.tone.bg }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.poster} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
          {visible && !reduce ? <PreviewVideo key={projects[shown].slug} src={projects[shown].preview} /> : null}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-[0.8rem] text-white">
            <span>{projects[shown].kind}</span>
            <span className="h-2 w-2 rounded-full" style={{ background: projects[shown].tone.accent }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function PreviewVideo({ src }: { src: string }) {
  const [ready, setReady] = useState(false);
  return (
    <video
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
      src={src}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      onCanPlay={() => setReady(true)}
    />
  );
}
