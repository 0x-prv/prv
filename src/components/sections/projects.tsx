
"use client";

import { useCallback, useEffect, useState } from "react";
import { accentGradient, display, displayBlack } from "@/components/ui/Type";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";


type Project = {
  title: string;
  type: string;
  description: string;
  tags: string[];
  gif: string;
  url: string;
  number: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "First 3D Portfolio",
    type: "3D Website",
    description:
      "An immersive 3D portfolio experience built with Three.js, blending interactive scenes with smooth navigation to showcase projects in a unique way.",
    tags: ["3D", "Three.js", "Portfolio"],
    gif: "/images/projects/3Dportfolio.gif",
    url: "https://prvport.vercel.app/",
  },
  {
    number: "02",
    title: "Bobby Hood",
    type: "Web App",
    description:
      "Independent Next.js project with a cinematic, outlaw-inspired aesthetic, built around bold typography and a distinct visual identity.",
    tags: ["Next.js", "UI/UX"],
    gif: "/images/projects/bobbyhood.gif",
    url: "https://bobbyhood.online/",
  },
  {
    number: "03",
    title: "Makeup Artist Portfolio",
    type: "Portfolio Website",
    description:
      "Clean, elegant portfolio site built for a makeup artist to showcase their work, booking details, and client gallery in a refined layout.",
    tags: ["Portfolio", "Design"],
    gif: "/images/projects/Makeupartistport.gif",
    url: "https://www.makeupbymissy.xyz/",
  },
  {
    number: "04",
    title: "OwlScope",
    type: "Blockchain Intelligence",
    description:
      "Subscription SaaS platform for on-chain analytics across the Solana ecosystem, surfacing token behavior and market intelligence in real time.",
    tags: ["SaaS", "Solana", "Analytics"],
    gif: "/images/projects/Owlscope.gif",
    url: "https://owlscope.site/",
  },
  {
    number: "05",
    title: "TAKTIKA",
    type: "Hackathon Project",
    description:
      "Next.js and Node.js monorepo built for a World Cup sports market intelligence hackathon, combining live data with a fan-focused interface.",
    tags: ["Hackathon", "Next.js", "Node.js"],
    gif: "/images/projects/taktika.gif",
    url: "https://taktika-web.vercel.app/",
  },
  {
    number: "06",
    title: "UGC Portfolio",
    type: "Creator Portfolio",
    description:
      "Portfolio site built to showcase user-generated content work and case studies, presenting campaigns and results in a clear, visual format.",
    tags: ["Portfolio", "UGC"],
    gif: "/images/projects/UGCportfolio.gif",
    url: "https://www.opsmiming.co/",
  },
  {
    number: "07",
    title: "GET FADES",
    type: "Barbershop Website",
    description:
      "A bold, modern barbershop website featuring a striking visual identity, interactive service sections, smooth animations, and a premium digital experience.",
    tags: ["Web Design", "Barbershop", "UI/UX"],
    gif: "/images/projects/getfades.mp4",
    url: "https://getfades.com/",
  },
];

const TOTAL = projects.length;

function wrap(index: number) {
  return ((index % TOTAL) + TOTAL) % TOTAL;
}

function relativePosition(index: number, active: number) {
  let distance = index - active;

  if (distance > TOTAL / 2) distance -= TOTAL;
  if (distance < -TOTAL / 2) distance += TOTAL;

  return distance;
}

function ArrowIcon({ left = false }: { left?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={`h-5 w-5 ${left ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path
        d="M4 12h16m-6-6 6 6-6 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const activeProject = projects[activeIndex];

  const changeProject = useCallback((direction: number) => {
    setActiveIndex((current) => wrap(current + direction));
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const element = event.target as HTMLElement | null;
      const tag = element?.tagName;

      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        element?.isContentEditable
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        changeProject(1);
      }

      if (event.key === "ArrowLeft") {
        changeProject(-1);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [changeProject]);

  return (
    <section
      id="projects"
      aria-label="Selected portfolio projects"
      className="relative isolate min-h-[calc(100svh-80px)] overflow-hidden bg-[#050507] text-white"
    >
      {/* CINEMATIC BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={activeProject.gif}
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 0.38, scale: 1.04 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0"
          >
            
            {activeProject.gif.endsWith(".mp4") ? (
  <video
    src={activeProject.gif}
    autoPlay
    loop
    muted
    playsInline
    className="h-full w-full object-cover object-center blur-[12px]"
  />
) : (
  <img
    src={activeProject.gif}
    alt=""
    className="h-full w-full object-cover object-center blur-[12px]"
  />
)}
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/85 to-[#050507]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/50" />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      {/* AMBIENT LIGHT */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: activeIndex % 2 === 0 ? 35 : -35,
          y: activeIndex % 3 === 0 ? -20 : 20,
        }}
        transition={{ duration: 1.2 }}
        className="pointer-events-none absolute right-[12%] top-[30%] h-[350px] w-[350px] rounded-full bg-[color:var(--accent-from)]/[0.06] blur-[110px]"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-80px)] max-w-[1600px] flex-col px-5 pb-8 pt-8 sm:px-8 lg:px-12 xl:px-16">
        {/* TOP HEADER */}
        <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/75 sm:text-xs">
            PRV / SELECTED WORK
          </p>

          <p className="hidden text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60 sm:block">
            INTERACTIVE PORTFOLIO — 2026
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-6 xl:gap-12">
          {/* LEFT PROJECT INFORMATION */}
          <div className="relative z-20 flex flex-col items-start">
            <div className="mb-9 flex items-center gap-4">
              <span className="h-px w-9 bg-white/70" />
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-white/75">
                FEATURED PROJECT / {activeProject.number}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.title}
                initial={{
                  opacity: 0,
                  y: reducedMotion ? 0 : 35,
                  filter: reducedMotion ? "none" : "blur(8px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                exit={{
                  opacity: 0,
                  y: reducedMotion ? 0 : -25,
                  filter: reducedMotion ? "none" : "blur(6px)",
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full"
              >
                <p className="mb-4 font-mono text-[0.65rem] uppercase tracking-[0.28em] text-[color:var(--accent-from)]">
                  {activeProject.type}
                </p>

                <h1
                  className={`${displayBlack} ${accentGradient} max-w-[650px] break-words text-[clamp(3.5rem,7vw,7.5rem)] leading-[0.91] tracking-[-0.04em]`}
                >
                  {activeProject.title}
                </h1>

                <p className="mt-7 max-w-[500px] text-sm leading-7 text-zinc-300 sm:text-base sm:leading-8">
                  {activeProject.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-9 inline-flex min-h-13 items-center gap-6 rounded-md bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] px-7 py-3.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-black shadow-[0_14px_40px_-12px_var(--accent-from)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-10px_var(--accent-to)]"
                >
                  EXPLORE PROJECT
                  <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-4 w-4"
                    >
                      <path
                        d="M7 17 17 7M8 7h9v9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT 3D CAROUSEL */}
          <div className="relative flex min-w-0 flex-col">
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-white/75">
                EXPLORE THE COLLECTION
              </p>

              <p className="font-mono text-[0.65rem] tabular-nums tracking-[0.2em] text-white">
                {String(activeIndex + 1).padStart(2, "0")}
                <span className="mx-2 text-white/40">/</span>
                {String(TOTAL).padStart(2, "0")}
              </p>
            </div>

            {/* CAROUSEL STAGE */}
            <div
              className="relative h-[300px] w-full overflow-hidden sm:h-[380px] md:h-[440px] lg:h-[440px] xl:h-[520px]"
              style={{ perspective: "1300px" }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                {projects.map((project, index) => {
                  const position = relativePosition(index, activeIndex);
                  const distance = Math.abs(position);
                  const isActive = position === 0;

                  // Square cards rotate and spread around the center.
                  // Only nearby cards remain visible.
                  const visible = distance <= 2;

                  const xPercent = position * 69;
                  const rotateY = position * -29;
                  const rotateZ = position * -3;
                  const scale = Math.max(0.65, 1 - distance * 0.16);
                  const depth = distance * -115;

                  return (
                    <motion.button
                      key={project.title}
                      type="button"
                      aria-label={`Select ${project.title}`}
                      aria-pressed={isActive}
                      tabIndex={visible ? 0 : -1}
                      onClick={() => setActiveIndex(index)}
                      initial={false}
                      animate={{
                        x: `${xPercent}%`,
                        rotateY: reducedMotion ? 0 : rotateY,
                        rotateZ: reducedMotion ? 0 : rotateZ,
                        scale,
                        z: depth,
                        opacity: visible ? 1 : 0,
                        filter:
                          distance === 0
                            ? "brightness(1)"
                            : distance === 1
                              ? "brightness(0.7)"
                              : "brightness(0.45)",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: reducedMotion ? 500 : 115,
                        damping: reducedMotion ? 100 : 23,
                        mass: 0.85,
                      }}
                      drag={isActive && !reducedMotion ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.16}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -65) {
                          changeProject(1);
                        } else if (info.offset.x > 65) {
                          changeProject(-1);
                        }
                      }}
                      whileHover={
                        visible && !reducedMotion
                          ? { y: -10 }
                          : undefined
                      }
                      className={`absolute left-1/2 top-1/2 aspect-square w-[205px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[22px] border bg-zinc-950 text-left shadow-[0_25px_65px_rgba(0,0,0,0.65)] outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-from)] sm:w-[255px] md:w-[300px] lg:w-[260px] xl:w-[320px] ${
                        isActive
                          ? "border-[color:var(--accent-from)]/80"
                          : "border-white/25"
                      }`}
                      style={{
                        transformStyle: "preserve-3d",
                        zIndex: 20 - distance,
                        pointerEvents: visible ? "auto" : "none",
                        touchAction: "pan-y",
                      }}
                    >
                      {/* IMAGE */}
                      <div className="absolute inset-0">
                        {project.gif.endsWith(".mp4") ? (
  <video
    src={project.gif}
    autoPlay
    loop
    muted
    playsInline
    preload="metadata"
    className="h-full w-full object-cover object-top"
  />
) : (
  <img
    src={project.gif}
    alt=""
    draggable={false}
    loading={distance <= 1 ? "eager" : "lazy"}
    className="h-full w-full select-none object-cover object-top"
  />
)}
                      </div>

                      {/* DARK OVERLAY */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/10" />

                      {/* CARD TOP */}
                      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
                        <span className="font-mono text-[0.65rem] tabular-nums tracking-[0.15em] text-white">
                          {project.number}
                        </span>

                        {isActive && (
                          <motion.span
                            layoutId="active-project-dot"
                            className="h-2.5 w-2.5 rounded-full bg-[color:var(--accent-from)] shadow-[0_0_15px_var(--accent-from)]"
                          />
                        )}
                      </div>

                      {/* CARD BOTTOM */}
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                        <p className="mb-2 font-mono text-[0.56rem] uppercase tracking-[0.2em] text-zinc-300">
                          {project.type}
                        </p>

                        <h3
                          className={`${display} break-words text-[clamp(1.45rem,2.5vw,2.3rem)] uppercase leading-[0.95] text-white`}
                        >
                          {project.title}
                        </h3>

                        {isActive && (
                          <div className="mt-4 h-[2px] w-full overflow-hidden bg-white/20">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "100%" }}
                              transition={{ duration: 0.6 }}
                              className="h-full bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)]"
                            />
                          </div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* CONTROLS */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                DRAG OR SELECT A CARD
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => changeProject(-1)}
                  aria-label="Previous project"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md transition-all duration-300 hover:border-[color:var(--accent-from)] hover:bg-[color:var(--accent-from)] hover:text-black"
                >
                  <ArrowIcon left />
                </button>

                <button
                  type="button"
                  onClick={() => changeProject(1)}
                  aria-label="Next project"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md transition-all duration-300 hover:border-[color:var(--accent-from)] hover:bg-[color:var(--accent-from)] hover:text-black"
                >
                  <ArrowIcon />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM PROGRESS NAVIGATION */}
        <div className="flex items-center justify-between gap-5 border-t border-white/15 pt-6">
          <p className="hidden text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50 sm:block">
            DESIGNED & DEVELOPED BY PRV
          </p>

          <div className="flex flex-1 items-center justify-center gap-2 sm:flex-none">
            {projects.map((project, index) => (
              <button
                key={project.number}
                type="button"
                aria-label={`Go to project ${index + 1}: ${project.title}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === activeIndex
                    ? "w-9 bg-[color:var(--accent-from)]"
                    : "w-3 bg-white/25 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          <p className="hidden text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50 sm:block">
            {String(activeIndex + 1).padStart(2, "0")} —{" "}
            {String(TOTAL).padStart(2, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}
