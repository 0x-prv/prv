import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/site/Arrow";
import { Reveal } from "@/components/site/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { steps } from "@/lib/process";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How Prince Rovee Villanueva takes a product from first idea to launch: discover, structure, design, build, test, refine and ship.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <section className="shell pb-16 pt-[calc(var(--header-h)+4rem)] lg:pt-[calc(var(--header-h)+6rem)]">
        <PageHeader
          as="h1"
          eyebrow="Process"
          thin="From the first idea"
          bold="to something real."
          description={
            <div className="space-y-4">
              <p>
                I don&apos;t see a project as simply a list of features to build.
                Every product starts with a problem, an idea, or a vision that
                needs to be understood before it can be turned into software.
              </p>
              <p>
                My process is built around taking that initial idea, giving it
                structure, shaping the experience, and gradually turning it into
                a working product.
              </p>
            </div>
          }
        />
      </section>

      <ol className="shell">
        {steps.map((s) => (
          <li key={s.number} className="border-t border-[color:var(--line)]">
            <Reveal amount={0.25} className="grid gap-6 py-[clamp(2.5rem,6vw,4.5rem)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] md:gap-16">
              <div>
                <div>
                  <p className="text-[0.9rem] text-ember">{s.label}</p>
                  <h2 className="mt-2 text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.04em] text-bone">
                    <span className="reveal-line"><span>{s.title}</span></span>
                  </h2>
                </div>
              </div>
              <div className="reveal-fade" style={{ ["--d" as string]: "0.15s" }}>
                <p className="max-w-[60ch] text-pretty text-[1.05rem] leading-[1.75] text-mist">{s.description}</p>
                <p className="mt-5 text-[0.9rem] text-bone/70">{s.tags.split(" · ").join(", ")}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <section className="shell border-t border-[color:var(--line)] py-[clamp(4rem,10vw,7rem)]">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <PageHeader
            size="section"
            thin="Built to"
            bold="move forward."
            description="The process may begin with a simple idea, but the goal is always the same: turn that idea into something useful, functional, and ready for the real world."
          />
          <Link href="/#contact" className="brand-gradient group inline-flex h-12 shrink-0 items-center gap-3 rounded-full pl-6 pr-2 text-[0.95rem] font-medium text-[#120806]">
            Let&apos;s build something real
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#120806]/15 transition-transform duration-500 group-hover:rotate-45">
              <Arrow />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
