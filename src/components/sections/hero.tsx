import { HeroCanvasLazy } from "@/components/hero3d/HeroCanvasLazy";
import { ActionButton } from "@/components/ui/ActionButton";
import { accentGradient, displayBlack, displayThin } from "@/components/ui/Type";
import { SITE } from "@/lib/constants";

/**
 * Server Component: the headline and copy are server-rendered for LCP, while
 * the WebGL portrait mounts behind a client-only boundary.
 */
export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center px-5 py-16 sm:px-8 lg:px-10"
    >
      {/* One canvas, repositioned per breakpoint, so only one WebGL context exists. */}
      <div className="pointer-events-none absolute left-1/2 top-[9%] h-[40vh] w-[min(86vw,23rem)] -translate-x-1/2 lg:left-auto lg:right-0 lg:top-0 lg:h-full lg:w-[54%] lg:translate-x-0">
        <HeroCanvasLazy src={SITE.avatar} />
      </div>

      <div className="relative z-10 w-full pt-[44vh] lg:max-w-[48%] lg:pt-0">
        <p className="mb-5 font-mono text-[0.65rem] uppercase tracking-[0.28em] text-[color:var(--accent-from)] sm:text-xs">
          Freelance Web Designer &middot; Developer
        </p>

        <h1 className="text-[clamp(2.5rem,7.4vw,6rem)] leading-[0.9] tracking-[-0.04em]">
          <span className={`block text-white ${displayThin}`}>
            Designed by a human.
          </span>
          <span className={`block ${displayBlack} ${accentGradient}`}>
            Built to convert.
          </span>
        </h1>

        <p className="mt-7 max-w-md text-pretty text-sm leading-7 text-zinc-400 sm:text-base">
          I design &amp; build clean, fast, responsive websites that merge
          strategy, aesthetics, and technology, and turn visitors into
          customers.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <ActionButton href="/projects" variant="primary">
            View My Work
          </ActionButton>
          <ActionButton href={SITE.resume} external>
            View Resume
          </ActionButton>
        </div>

        <div className="mt-10 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
          <span
            aria-hidden
            className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent-from)]"
          />
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-zinc-400">
            Available for Freelance Projects
          </p>
        </div>
      </div>
    </section>
  );
}
