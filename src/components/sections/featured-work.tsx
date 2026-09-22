"use client";

import { Anton } from "next/font/google";
import Link from "next/link";
import { projects } from "@/lib/data";

const display = Anton({ subsets: ["latin"], weight: "400" });

const metal =
  "bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent";

export function FeaturedWork() {
  return (
    <section
      id="featured-work"
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:py-32"
    >
      {/* ambient glow, consistent sa buong site */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[10%] top-[5%] h-[min(60vw,480px)] w-[min(60vw,480px)] rounded-full blur-3xl"
        style={{
          background:
            "color-mix(in oklab, var(--page-accent, #7c3aed) 10%, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Featured Work
            </p>
            <h2
              className={`${display.className} ${metal} text-[clamp(2.25rem,6vw,4rem)] uppercase leading-[0.95] tracking-[-0.01em]`}
            >
              A glimpse of what I&apos;ve built
            </h2>
          </div>

          <Link
            href="/projects"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:border-white/30 hover:bg-white/[0.08]"
          >
            See all projects
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path
                d="M7 17 17 7M8 7h9v9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)]"
            >
              {/* subtle top-edge sheen, premium touch */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* gif preview */}
              {project.gif ? (
                <div className="relative aspect-video w-full overflow-hidden">
                  <img
                    src={project.gif}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover brightness-[0.85] transition duration-500 group-hover:scale-[1.03] group-hover:brightness-100"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                  />
                </div>
              ) : null}

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
                  {project.type}
                </p>

                <h3
                  className={`${display.className} ${metal} mt-3 text-2xl uppercase leading-none tracking-[-0.01em] sm:text-3xl`}
                >
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-6 text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-zinc-300 transition-colors group-hover:border-white/20 group-hover:text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* corner glow accent para di flat */}
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "color-mix(in oklab, var(--page-accent, #7c3aed) 25%, transparent)",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}