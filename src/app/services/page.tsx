import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/site/Arrow";
import { Reveal } from "@/components/site/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, UI/UX, full stack systems, AI automation, Web3 and blockchain, and deployment, from Prince Rovee Villanueva.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="shell pb-16 pt-[calc(var(--header-h)+4rem)] lg:pt-[calc(var(--header-h)+6rem)]">
        <PageHeader
          as="h1"
          eyebrow="Services"
          thin="I build digital products"
          bold="from idea to launch."
          description="Good digital products need more than a polished interface. They need clear thinking, reliable systems, and technology that serves a purpose. I work across frontend, backend, AI, and blockchain to turn ideas into functional digital experiences, from focused websites and interactive applications to more complex products built around data, automation, and on-chain infrastructure."
        />
      </section>

      <ol className="shell">
        {services.map((s) => (
          <li key={s.title} className="border-t border-[color:var(--line)] py-[clamp(3rem,7vw,5.5rem)]">
            <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12" amount={0.2}>
              <div>
                <h2 className="text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[1] tracking-[-0.045em] text-bone">
                  <span className="reveal-line"><span>{s.title}</span></span>
                </h2>
                <p className="reveal-fade mt-4 font-serif-italic text-[1.4rem] text-bone/80" style={{ ["--d" as string]: "0.1s" }}>
                  {s.tagline}
                </p>
              </div>
              <div className="reveal-fade space-y-6" style={{ ["--d" as string]: "0.2s" }}>
                <p className="text-pretty leading-[1.75] text-mist">{s.description}</p>
                <ul className="space-y-2 text-bone/90">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-ember" />
                      {h}
                    </li>
                  ))}
                </ul>
                <p className="text-[0.9rem] text-mist">{s.stack.join(", ")}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <section className="shell border-t border-[color:var(--line)] py-[clamp(4rem,10vw,7rem)]">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <PageHeader size="section" thin="Have an idea worth building?" bold="Let's make it real." />
          <Link href="/#contact" className="brand-gradient group inline-flex h-12 shrink-0 items-center gap-3 rounded-full pl-6 pr-2 text-[0.95rem] font-medium text-[#120806]">
            Start a project
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#120806]/15 transition-transform duration-500 group-hover:rotate-45">
              <Arrow />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
