import type { Metadata } from "next";
import { AllProjects } from "@/components/work/AllProjects";
import { WorkIndex } from "@/components/work/WorkIndex";
import { PageHeader } from "@/components/ui/PageHeader";
import { liveCount, projectCount } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects by Prince Rovee Villanueva: 3D websites, Solana analytics, hackathon builds and brand sites, with live links and source code.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <section className="shell pb-[clamp(5rem,12vw,10rem)] pt-[calc(var(--header-h)+4rem)] lg:pt-[calc(var(--header-h)+6rem)]">
      <div className="mb-16 flex flex-col gap-8 md:mb-24 md:flex-row md:items-end md:justify-between">
        <PageHeader as="h1" eyebrow={`${projectCount} projects`} thin="The work," bold="in full." />
        <p className="max-w-sm text-pretty text-[0.95rem] leading-relaxed text-mist">
          Independent products, client sites and hackathon builds:
          {" "}{projectCount} in all, {liveCount} of them live. Spin the ring for
          the featured work, or scroll for everything on GitHub.
        </p>
      </div>
      <WorkIndex />
      <AllProjects />
    </section>
  );
}
