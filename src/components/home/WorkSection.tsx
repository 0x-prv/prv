import Link from "next/link";
import { Arrow } from "@/components/site/Arrow";
import { WorkIndex } from "@/components/work/WorkIndex";
import { PageHeader } from "@/components/ui/PageHeader";
import { projects } from "@/lib/projects";

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="shell pb-[clamp(5rem,12vw,10rem)]">
      {/* Kept compact so the heading and the whole ring fit in one screen. */}
      <div className="mb-6 flex flex-col gap-4 pt-[clamp(1.5rem,4vh,3rem)] md:mb-8 md:flex-row md:items-end md:justify-between md:gap-8">
        <PageHeader size="section" thin="Selected" bold="work, shipped." />
        <div className="max-w-sm text-[0.95rem] leading-relaxed text-mist">
          <p className="hidden md:block">
            {projects.length} projects across 3D, Web3, SaaS and brand sites.
            Open any of them for the story, the stack and the live build.
          </p>
          <Link href="/projects" className="group inline-flex md:mt-5 items-center gap-2 text-bone">
            <span className="link-draw">The full index</span>
            <Arrow className="h-3 w-3 transition-transform duration-500 group-hover:rotate-45" />
          </Link>
        </div>
      </div>
      <WorkIndex />
    </section>
  );
}
