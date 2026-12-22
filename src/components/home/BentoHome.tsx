import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { LuBot, LuFileText, LuFolderOpen, LuLayers, LuUser, LuWorkflow } from "react-icons/lu";
import { Arrow } from "@/components/site/Arrow";
import { SITE } from "@/lib/constants";
import { steps } from "@/lib/process";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { TOOLS } from "@/lib/tools";
import { BentoCard } from "./bento/BentoCard";
import { BentoSpotlight } from "./bento/BentoSpotlight";
import { IntroCurtain } from "./bento/IntroCurtain";
import { ProjectsPreview } from "./bento/ProjectsPreview";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const HEADLINE: { text: string; serif?: boolean }[] = [
  { text: "Full stack systems," },
  { text: "shaped by AI, built on\u2011chain.", serif: true },
];

const ai = services.find((s) => s.title.startsWith("AI"));

/**
 * The home page as one screen: who I am, the tools I use and a bento of
 * cards, one for each part of the site. On a laptop it all fits without
 * scrolling; on a phone the cards stack.
 */
export function BentoHome() {
  let w = 0;
  return (
    <section
      aria-labelledby="home-title"
      className="flex flex-col gap-4 px-4 pb-8 pt-6 sm:px-6 lg:h-[100svh] lg:min-h-[640px] lg:gap-[clamp(0.7rem,1.7vh,1.15rem)] lg:px-7 lg:py-[clamp(1rem,2.6vh,1.75rem)]"
    >
      <IntroCurtain />

      {/* Who and what */}
      <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
        <div className="min-w-0">
          <p className="bento-in flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.82rem] text-mist" style={d(0)}>
            <span className="pulse-dot relative h-2 w-2 shrink-0 rounded-full bg-emerald-400 text-emerald-400" aria-hidden />
            <span className="whitespace-nowrap text-bone">{SITE.role}</span>
            <span aria-hidden className="hidden sm:inline">·</span>
            <span className="whitespace-nowrap">Open to freelance projects</span>
          </p>
          <h1
            id="home-title"
            className="mt-2.5 text-balance text-[clamp(2.1rem,3.4vw,3.6rem)] font-medium leading-[1] tracking-[-0.05em] text-bone"
          >
            <span className="sr-only">{SITE.fullName}, {SITE.role}. </span>
            {HEADLINE.map((part) => (
              <span key={part.text} className={part.serif ? "font-serif-italic text-bone/90" : undefined}>
                {part.text.split(" ").map((word) => (
                  <span key={`${word}-${w}`} className="word-mask">
                    <span className="word-rise" style={d(0.05 + w++ * 0.06)}>
                      {word}
                    </span>
                    {"\u00a0"}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="bento-in mt-3 max-w-[78ch] text-pretty text-[0.95rem] leading-relaxed text-mist" style={d(0.45)}>
            I&apos;m <span className="text-bone">{SITE.fullName}</span>, a full stack engineer in Manila. I design
            and build the interface, the backend and the logic underneath, for the web, for AI products and for the
            chain.
          </p>
        </div>
        <div className="bento-in flex shrink-0 items-center gap-2.5" style={d(0.5)}>
          <Link
            href="/contact"
            data-cursor="hover"
            className="brand-gradient group inline-flex h-11 items-center gap-3 rounded-full pl-5 pr-1.5 text-[0.92rem] font-medium text-[#120806] shadow-[0_14px_40px_-14px_#ff6a3d] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5"
          >
            Get in touch
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#120806]/15 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45">
              <Arrow />
            </span>
          </Link>
        </div>
      </header>

      {/* Tools strip */}
      <div
        className="bento-in drift-pause flex items-center gap-5 overflow-hidden rounded-[1.2rem] border border-[color:var(--line)] bg-white/[0.02] py-3 pl-4 sm:pl-5"
        style={d(0.55)}
      >
        <div className="hidden shrink-0 border-r border-[color:var(--line)] pr-5 sm:block">
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ember">Daily drivers</p>
          <p className="mt-0.5 text-[0.95rem] font-medium tracking-[-0.01em] text-bone">Tools I work with</p>
        </div>
        <div className="fade-x min-w-0 flex-1 overflow-hidden" role="region" aria-label="Tools I work with">
          <ul className="drift-x flex w-max gap-9 pr-9 [animation-duration:40s]">
            {[...TOOLS, ...TOOLS].map(({ name, icon: Icon }, n) => (
              <li
                key={`${name}-${n}`}
                aria-hidden={n >= TOOLS.length}
                className="flex items-center gap-2.5 text-mist transition-colors duration-300 hover:text-bone"
              >
                <Icon className="h-[1.15rem] w-[1.15rem] shrink-0" aria-hidden />
                <span className="whitespace-nowrap text-[0.9rem]">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bento */}
      <BentoSpotlight className="grid min-h-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:gap-[clamp(0.6rem,1.4vh,0.95rem)]">
        <BentoCard
          href="/projects"
          title="Projects"
          desc="Client sites, products and builds, each one live."
          icon={LuFolderOpen}
          layout="split"
          delay={0.65}
          className="sm:col-span-2 lg:col-span-2"
          aside={
            <p className="flex items-baseline gap-2">
              <span className="text-[2.4rem] font-medium leading-none tracking-[-0.05em] text-bone">{projects.length}</span>
              <span className="text-[0.85rem] text-mist">projects, open any for the story and the stack</span>
            </p>
          }
        >
          <ProjectsPreview />
        </BentoCard>

        <BentoCard
          href="/about"
          title="About"
          desc="Who I am and how I work."
          icon={LuUser}
          delay={0.75}
          className="h-[17rem] lg:h-auto"
        >
          <PhotoStack />
        </BentoCard>

        <BentoCard
          href="/services"
          title="AI builds"
          desc="Agents, automations and the AI tools I wire into products."
          icon={LuBot}
          delay={0.85}
          className="h-[15rem] lg:h-auto"
        >
          <div className="flex h-full flex-col justify-center gap-2.5">
            <ChipRow items={ai?.highlights ?? []} />
            <ChipRow items={ai?.stack ?? []} reverse />
          </div>
        </BentoCard>

        <BentoCard
          href={SITE.resume}
          external
          title="Résumé"
          desc="Experience, projects and stack in one page."
          icon={LuFileText}
          delay={0.95}
          className="h-[15rem] lg:h-auto"
        >
          <ResumeSheet />
        </BentoCard>

        <BentoCard
          href="/process"
          title="Process"
          desc="From the first idea to something real."
          icon={LuWorkflow}
          delay={1.05}
          className="h-[15rem] lg:h-auto"
        >
          <div className="fade-y absolute inset-0 overflow-hidden">
            <ol className="drift-y flex flex-col gap-2 pb-2 [animation-duration:26s]">
              {[...steps, ...steps].map((s, n) => (
                <li
                  key={`${s.number}-${n}`}
                  aria-hidden={n >= steps.length}
                  className="rounded-xl border border-[color:var(--line)] bg-white/[0.025] px-3 py-2"
                >
                  <p className="text-[0.7rem] text-ember">
                    {s.number} · {s.label}
                  </p>
                  <p className="mt-0.5 text-[0.85rem] text-bone">{s.title}</p>
                </li>
              ))}
            </ol>
          </div>
        </BentoCard>

        <BentoCard
          href="/services"
          title="Services"
          desc="What I build, from the interface to deployment."
          icon={LuLayers}
          delay={1.15}
          className="sm:col-span-2 lg:col-span-2"
        >
          <ul className="grid h-full content-center gap-x-6 sm:grid-cols-2">
            {services.map((s, n) => (
              <li
                key={s.title}
                className="bento-in flex items-center justify-between gap-3 border-b border-[color:var(--line)] py-[clamp(0.3rem,0.9vh,0.55rem)] last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
                style={d(1.2 + n * 0.06)}
              >
                <span className="flex min-w-0 items-center gap-3 whitespace-nowrap text-[0.9rem] text-bone">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/[0.05] text-[0.68rem] tabular-nums text-ember">
                    {s.number}
                  </span>
                  {s.title}
                </span>
              </li>
            ))}
          </ul>
        </BentoCard>
      </BentoSpotlight>
    </section>
  );
}

/** Three photos, fanned like prints on a desk; they spread when the card is hovered. */
function PhotoStack() {
  const photos = [
    { src: "/images/profile/aboutme-hero-1024.webp", pos: "object-[62%_25%]", x: "-46%", r: "-11deg", hx: "-64%", hy: "4px", hr: "-15deg", z: 1, f: "0s" },
    { src: "/images/profile/prince-hero.png", pos: "object-[50%_28%]", x: "46%", r: "10deg", hx: "64%", hy: "4px", hr: "14deg", z: 2, f: "-2s" },
    { src: "/images/profile/aboutme-head-1152.webp", pos: "object-[28%_30%]", x: "0%", r: "-2deg", hx: "0%", hy: "-8px", hr: "0deg", z: 3, f: "-4s" },
  ];
  return (
    <div className="absolute inset-0 grid place-items-center">
      {photos.map((p) => (
        <div key={p.src} className="photo-float absolute" style={{ zIndex: p.z, animationDelay: p.f }}>
          <div
            className="photo-card relative aspect-[4/5] h-[clamp(7rem,15vh,9.5rem)] overflow-hidden rounded-[0.9rem] border-[3px] border-[#1a1a1d] bg-[#141416] shadow-[0_18px_40px_-12px_rgb(0_0_0/0.85)]"
            style={{ "--x": p.x, "--r": p.r, "--hx": p.hx, "--hy": p.hy, "--hr": p.hr } as CSSProperties}
          >
            <Image src={p.src} alt="" fill sizes="160px" className={`object-cover ${p.pos}`} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** A row of chips drifting sideways; the second row runs the other way. */
function ChipRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="fade-x overflow-hidden">
      <ul className={`${reverse ? "drift-x-rev" : "drift-x"} flex w-max gap-2 pr-2 [animation-duration:28s]`}>
        {[...items, ...items].map((t, n) => (
          <li
            key={`${t}-${n}`}
            aria-hidden={n >= items.length}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[color:var(--line)] bg-white/[0.03] px-3 py-1.5 text-[0.78rem] text-bone/85"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A small paper page with a PDF tag; it lifts out on hover. */
function ResumeSheet() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="photo-float">
        <div className="doc-sheet relative aspect-[3/4] h-[clamp(6rem,12.5vh,8rem)] rounded-[0.6rem] bg-bone p-3 shadow-[0_20px_40px_-14px_rgb(0_0_0/0.9)]">
          <div className="h-2 w-2/3 rounded-full bg-[#08080a]/80" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#08080a]/30" />
          <div className="mt-3 space-y-1.5">
            {[100, 92, 96, 70, 88, 60].map((wd, n) => (
              <div key={n} className="h-1 rounded-full bg-[#08080a]/15" style={{ width: `${wd}%` }} />
            ))}
          </div>
          <span className="brand-gradient absolute -bottom-2 -right-3 rounded-md px-2 py-0.5 text-[0.65rem] font-semibold text-[#120806] shadow-md">
            PDF
          </span>
        </div>
      </div>
    </div>
  );
}
