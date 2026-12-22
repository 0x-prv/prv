import type { CSSProperties } from "react";
import { Arrow } from "@/components/site/Arrow";
import { Reveal } from "@/components/site/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { moreProjects, projects, type MoreProject } from "@/lib/projects";

type Item = MoreProject;

const featured: Item[] = projects.map((p) => ({
  title: p.title,
  kind: p.kind,
  summary: p.summary,
  stack: p.stack,
  status: "live",
  live: p.live,
  repo: p.repo,
}));

const live = [...moreProjects.filter((p) => p.status === "live" && p.role), ...featured, ...moreProjects.filter((p) => p.status === "live" && !p.role)];
const building = moreProjects.filter((p) => p.status === "building");

/**
 * The full index under the ring: every project, split into what is live and
 * what is still being built. Cards fade up as they come into view.
 */
export function AllProjects() {
  return (
    <section aria-labelledby="all-projects" className="mt-[clamp(4rem,9vw,7rem)] border-t border-[color:var(--line)] pt-[clamp(3rem,7vw,5rem)]">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div id="all-projects">
          <PageHeader size="section" thin="Everything" bold="on my GitHub." />
        </div>
        <p className="max-w-sm text-pretty text-[0.95rem] leading-relaxed text-mist">
          {live.length} live and {building.length} still being built. Open a live site or read the code.
        </p>
      </div>

      <Group title="Live" tone="live" items={live} />
      <Group title="Not deployed yet" tone="building" items={building} />
    </section>
  );
}

function Group({ title, tone, items }: { title: string; tone: "live" | "building"; items: Item[] }) {
  return (
    <div className="mt-12">
      <h3 className="flex items-center gap-3 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-bone">
        <span
          aria-hidden
          className={`pulse-dot relative h-2 w-2 rounded-full ${tone === "live" ? "bg-emerald-400 text-emerald-400" : "bg-amber-400 text-amber-400"}`}
        />
        {title}
        <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[0.7rem] font-medium tracking-normal text-mist">{items.length}</span>
      </h3>
      <Reveal as="ul" amount={0.05} className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((p, n) => (
          <li key={p.title} className="reveal-fade" style={{ "--d": `${Math.min(n, 9) * 0.05}s` } as CSSProperties}>
            <div className="bento-card flex h-full flex-col rounded-[1.2rem] border border-[color:var(--line)] p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="truncate text-[0.78rem] text-mist">{p.kind}</p>
              {p.role ? (
                <span className="brand-gradient shrink-0 rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold text-[#120806]">
                  {p.role}
                </span>
              ) : null}
            </div>
            <p className="mt-2 text-[1.15rem] font-medium tracking-[-0.02em] text-bone">{p.title}</p>
            <p className="mt-2 line-clamp-3 text-pretty text-[0.88rem] leading-relaxed text-mist">{p.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full border border-[color:var(--line)] px-2.5 py-0.5 text-[0.72rem] text-bone/75">
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex gap-4 pt-5 text-[0.85rem]">
              {p.live ? (
                <a href={p.live} target="_blank" rel="noopener noreferrer" data-cursor="hover" className="group inline-flex items-center gap-1.5 text-bone">
                  <span className="link-draw">Live site</span>
                  <Arrow className="h-3 w-3 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              ) : (
                <span className="text-mist">Not deployed yet</span>
              )}
              {p.repo ? (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" data-cursor="hover" className="group inline-flex items-center gap-1.5 text-mist hover:text-bone">
                  <span className="link-draw">Code</span>
                  <Arrow className="h-3 w-3 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              ) : null}
            </div>
            </div>
          </li>
        ))}
      </Reveal>
    </div>
  );
}
