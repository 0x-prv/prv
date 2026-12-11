import Link from "next/link";
import { StippleLensLazy } from "@/components/hero3d/StippleLensLazy";
import { Arrow } from "@/components/site/Arrow";
import { Reveal } from "@/components/site/Reveal";
import { SITE } from "@/lib/constants";

/**
 * Server-rendered copy for LCP; the WebGL sculpture mounts behind it on the
 * client. Composition: positioning rail on top, headline anchored low-left,
 * sculpture filling the right two thirds like a lit object on a stage.
 */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[var(--header-h)]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <StippleLensLazy />
      </div>

      <div className="shell flex items-center justify-between gap-6 pt-5 text-[0.85rem] text-mist">
        <p className="text-bone">{SITE.role}</p>
        <p className="hidden sm:block">{SITE.focus.join(" / ")}</p>
      </div>

      <div className="shell mt-auto pb-[clamp(2rem,6vh,4.5rem)] pt-[44svh] lg:max-w-[56%] lg:pt-24">
        <Reveal as="div" amount={0}>
          <h1
            id="hero-title"
            className="max-w-[13ch] text-[clamp(3.1rem,8.6vw,8.75rem)] lg:text-[clamp(2.75rem,4.4vw,5rem)] font-medium leading-[0.9] tracking-[-0.058em] text-bone"
          >
            <span className="sr-only">{SITE.fullName}, {SITE.role}. </span>
            <span className="reveal-line"><span style={{ ["--d" as string]: "0.15s" }}>Full stack</span></span>
            <span className="reveal-line"><span style={{ ["--d" as string]: "0.25s" }}>systems, shaped</span></span>
            <span className="reveal-line">
              <span className="font-serif-italic text-bone/90" style={{ ["--d" as string]: "0.35s" }}>
                by AI, built on&#8209;chain.
              </span>
            </span>
          </h1>

          <div className="mt-10 grid gap-8 lg:mt-10">
            <div>
              <div style={{ ["--d" as string]: "0.6s" }} className="reveal-fade">
                <p className="max-w-[46ch] text-pretty text-[1.05rem] leading-[1.65] text-mist">
                  I&apos;m <span className="text-bone">{SITE.fullName}</span>, a
                  full stack engineer in Manila. I design and build the
                  interface, the backend and the logic underneath, for the web,
                  for AI products and for the chain.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/#work"
                    className="brand-gradient group inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-2 text-[0.95rem] font-medium text-[#120806] shadow-[0_14px_40px_-14px_#ff6a3d] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5"
                  >
                    See selected work
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#120806]/15 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45">
                      <Arrow />
                    </span>
                  </Link>
                  <a
                    href={SITE.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-12 items-center gap-3 rounded-full border border-[color:var(--line-strong)] pl-6 pr-2 text-[0.95rem] text-bone transition-colors duration-300 hover:border-bone/60"
                  >
                    Résumé
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-bone/10 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45">
                      <Arrow />
                    </span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
