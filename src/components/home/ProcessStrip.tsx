import Link from "next/link";
import { Arrow } from "@/components/site/Arrow";
import { PageHeader } from "@/components/ui/PageHeader";
import { steps } from "@/lib/process";

/** The seven-step process as a compact, numbered sequence. */
export function ProcessStrip() {
  return (
    <section id="process" aria-label="Process" className="shell border-t border-[color:var(--line)] py-[clamp(5rem,12vw,10rem)]">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <PageHeader size="section" thin="From the first idea" bold="to something real." />
        <Link href="/process" className="group inline-flex items-center gap-2 text-bone">
          <span className="link-draw">How I work</span>
          <Arrow className="h-3 w-3 transition-transform duration-500 group-hover:rotate-45" />
        </Link>
      </div>

      <ol className="mt-14 grid gap-px overflow-hidden rounded-[1.25rem] border border-[color:var(--line)] bg-[color:var(--line)] sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li key={s.number} className="group relative bg-[#08080a] p-6 transition-colors duration-500 hover:bg-[#111113] sm:p-7">
            <p className="text-[0.9rem] text-mist transition-colors duration-500 group-hover:text-ember">{s.label}</p>
            <p className="mt-8 text-[1.15rem] font-medium tracking-[-0.02em] text-bone">{s.title}</p>
          </li>
        ))}
        <li className="flex items-end bg-[#08080a] p-6 sm:p-7">
          <Link href="/#contact" className="group inline-flex items-center gap-3 text-bone">
            <span className="text-[1.15rem] font-medium tracking-[-0.02em]">Start yours</span>
            <span className="brand-gradient grid h-9 w-9 place-items-center rounded-full text-[#120806] transition-transform duration-500 group-hover:rotate-45">
              <Arrow />
            </span>
          </Link>
        </li>
      </ol>
    </section>
  );
}
