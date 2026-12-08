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
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 py-16 sm:px-8 lg:px-10"
    >
      {/* One canvas, repositioned per breakpoint, so only one WebGL context
          exists. Flush to the top/right/bottom edges: the portrait bleeds. */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-[46vh] w-[min(80vw,21rem)] [mask-image:linear-gradient(to_bottom,#000_68%,transparent_98%)] lg:h-full lg:w-[56%] lg:[mask-image:none]"
      >
        <HeroCanvasLazy />
      </div>

      <div className="relative z-10 w-full pt-[42vh] lg:max-w-[46%] lg:pt-0">
        <p
          className="hero-rise mb-5 font-mono text-[0.65rem] uppercase tracking-[0.28em] text-[color:var(--accent-from)] sm:text-xs"
          style={{ animationDelay: "0.15s" }}
        >
          Freelance Web Designer &middot; Developer
        </p>

        <h1
          className="hero-rise text-[clamp(2.5rem,7.4vw,6rem)] leading-[0.9] tracking-[-0.04em]"
          style={{ animationDelay: "0.3s" }}
        >
          <span className={`block text-white ${displayThin}`}>
            Designed by a human.
          </span>
          <span className={`block ${displayBlack} ${accentGradient}`}>
            Built to convert.
          </span>
        </h1>

        <p
          className="hero-rise mt-7 max-w-md text-pretty text-sm leading-7 text-zinc-400 sm:text-base"
          style={{ animationDelay: "0.5s" }}
        >
          I design &amp; build clean, fast, responsive websites that merge
          strategy, aesthetics, and technology, and turn visitors into
          customers.
        </p>

        <div
          className="hero-rise mt-9 flex flex-wrap items-center gap-4"
          style={{ animationDelay: "0.66s" }}
        >
          <ActionButton href="/projects" variant="primary">
            View My Work
          </ActionButton>
          <ActionButton href={SITE.resume} external>
            View Resume
          </ActionButton>
        </div>

        <div
          className="hero-rise mt-10 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2"
          style={{ animationDelay: "0.82s" }}
        >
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
