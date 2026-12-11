import Link from "next/link";
import { Arrow } from "@/components/site/Arrow";
import { WorkIndex } from "@/components/work/WorkIndex";
import { PageHeader } from "@/components/ui/PageHeader";
import { projects } from "@/lib/projects";

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="shell pb-[clamp(5rem,12vw,10rem)]">
      <div className="mb-12 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between">
        <PageHeader size="section" thin="Selected" bold="work, shipped." />
        <div className="max-w-sm text-[0.95rem] leading-relaxed text-mist">
          <p>
            {projects.length} projects across 3D, Web3, SaaS and brand sites.
            Open any of them for the story, the stack and the live build.
          </p>
          <Link href="/projects" className="group mt-5 inline-flex items-center gap-2 text-bone">
            <span className="link-draw">The full index</span>
            <Arrow className="h-3 w-3 transition-transform duration-500 group-hover:rotate-45" />
          </Link>
        </div>
      </div>
      <WorkIndex />
    </section>
  );
}
