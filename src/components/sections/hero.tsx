import { Anton } from "next/font/google";
import Link from "next/link";

const display = Anton({ subsets: ["latin"], weight: "400" });

// Palitan mo ng true kapag may tunay ka nang transparent na prince-cutout.png
const USE_CUTOUT = false;

const PORTRAIT_SRC = USE_CUTOUT
  ? "/images/profile/prince-cutout.png"
  : "/images/profile/prince-hero.png";

// Mas malaki na ang malinaw na bilog (58%), pero transparent pa rin sa lahat ng gilid
const portraitMask = USE_CUTOUT
  ? undefined
  : {
      WebkitMaskImage:
        "radial-gradient(ellipse 50% 50% at 50% 50%, #000 58%, transparent 100%)",
      maskImage:
        "radial-gradient(ellipse 50% 50% at 50% 50%, #000 58%, transparent 100%)",
    };

const metal =
  "bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-32 pt-24 text-white sm:px-8 sm:pt-32 lg:px-14 lg:pb-16"
    >
      {/* soft accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[12%] top-[28%] h-[min(70vw,560px)] w-[min(70vw,560px)] rounded-full blur-3xl"
        style={{
          background:
            "color-mix(in oklab, var(--page-accent) 10%, transparent)",
        }}
      />

      {/* arc + sparkle (desktop) */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[3%] top-[14%] hidden aspect-square h-[72%] rounded-full border border-white/15 [clip-path:inset(0_0_0_50%)] lg:block"
      />
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="absolute right-[4.5%] top-[52%] hidden h-6 w-6 text-white/80 lg:block"
        fill="currentColor"
      >
        <path d="M12 0c.6 6.6 4.8 10.8 12 12-7.2 1.2-11.4 5.4-12 12-.6-6.6-4.8-10.8-12-12C7.2 10.8 11.4 6.6 12 0Z" />
      </svg>

      {/* portrait (background version): desktop/tablet lang, mula lg:. Sa mobile, gumagamit tayo ng ibang portrait block sa taas ng content */}
      <div
        className="pointer-events-none absolute bottom-16 right-0 hidden aspect-[4/5] w-[75vw] overflow-hidden opacity-40 sm:w-[58vw] sm:opacity-80 lg:block lg:bottom-20 lg:right-[12%] lg:w-[min(44vw,36rem)] lg:opacity-90"
        style={portraitMask}
      >
        <img
          src={PORTRAIT_SRC}
          alt="Portrait of Prince Villanueva"
          className={
            USE_CUTOUT
              ? "absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
              : "absolute bottom-0 left-1/2 h-[135%] w-auto max-w-none -translate-x-1/2 brightness-[0.7] contrast-110"
          }
        />
      </div>

      {/* dark fade sa kaliwa para mabasa ang text â€” desktop/tablet lang */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-full bg-gradient-to-r from-black/70 via-black/25 to-transparent lg:block lg:w-[70%]"
      />

      {/* content */}
      <div className="relative z-10 w-full max-w-6xl">
        {/* mobile portrait â€” buong katawan, malinaw, may glow sa likod, walang frame/crop, lg:hidden */}
        <div className="relative mx-auto mb-4 aspect-[4/5] w-[72vw] max-w-[320px] lg:hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--page-accent) 40%, transparent) 0%, color-mix(in oklab, var(--page-accent) 18%, transparent) 45%, transparent 75%)",
            }}
          />
          <div className="absolute inset-0 overflow-hidden" style={portraitMask}>
            <img
              src={PORTRAIT_SRC}
              alt="Portrait of Prince Villanueva"
              className="absolute bottom-0 left-1/2 h-[120%] w-auto max-w-none -translate-x-1/2 object-contain"
            />
          </div>
        </div>

        <p className="mb-5 text-center text-[0.65rem] font-medium uppercase tracking-[0.32em] text-zinc-400 sm:text-xs lg:text-left">
          Freelance Web Designer Â· Developer Â· AI Engineer
        </p>

        <h1
          className={`${display.className} ${metal} text-center text-[clamp(2.75rem,11vw,10.5rem)] uppercase leading-[0.95] tracking-[-0.01em] sm:text-[clamp(4rem,13.5vw,10.5rem)] sm:leading-[0.88] lg:text-left`}
        >
          Web Designer
          <br />& Developer
        </h1>

        <p className="mx-auto mt-7 max-w-md text-pretty text-center text-sm leading-6 text-zinc-300 sm:text-base sm:leading-7 lg:mx-0 lg:text-left">
          I design & build clean, fast, responsive websites that merge strategy,
          aesthetics, and technology, and turn visitors into customers.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:justify-start">
          <Link
            href="/projects"
            className="inline-flex min-h-12 items-center gap-6 rounded-sm bg-gradient-to-b from-zinc-100 to-zinc-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-black shadow-[0_12px_30px_-12px_rgba(255,255,255,0.35)] transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            View My Work
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          {/* bubukas ang PDF sa bagong tab */}
          <a
            href="/PRV_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            View Resume
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      {/* available badge (desktop) */}
      <div className="absolute bottom-24 right-10 z-10 hidden text-right lg:block">
        <p className="text-[0.6rem] font-medium uppercase tracking-[0.3em] text-zinc-400">
          Available for
        </p>
        <p className={`${display.className} ${metal} text-3xl uppercase leading-none`}>
          Freelance
        </p>
        <p className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.3em] text-zinc-400">
          Projects
        </p>
      </div>
    </section>
  );
}

