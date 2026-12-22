import type { Metadata } from "next";
import Link from "next/link";
import { AboutSection } from "@/components/about/AboutSection";
import { Arrow } from "@/components/site/Arrow";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Prince Rovee Villanueva, an AI full stack engineer in Manila working across web development, AI and blockchain.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AboutSection asPage />

      <section aria-labelledby="approach-title" className="shell grid gap-8 border-t border-[color:var(--line)] py-[clamp(3.5rem,7vw,5.5rem)] lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <h2 id="approach-title" className="text-[clamp(2rem,4.6vw,3.75rem)] font-medium leading-[1] tracking-[-0.045em] text-bone">
          How I <span className="font-serif-italic text-bone/80">approach it.</span>
        </h2>
        <div className="max-w-[60ch] space-y-5 text-pretty text-[1.1rem] leading-[1.75] text-mist">
          <p className="text-bone">I believe the best way to learn software development is to build real things.</p>
          <p>
            Every project is an opportunity to understand a system more deeply,
            from how a user interacts with an interface to how data moves
            through the backend and how the different pieces connect together.
          </p>
          <p>
            I&apos;m interested in building products that are not only visually
            strong, but functional, useful, and built with room to grow.
          </p>
          <div className="pt-6">
            <p className="text-[0.85rem]">Open to</p>
            <p className="mt-2 text-bone">Freelance projects, full stack opportunities, Web3 and AI products.</p>
            <Link href="/contact" className="brand-gradient group mt-7 inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-2 text-[0.95rem] font-medium text-[#120806]">
              Let&apos;s build something
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#120806]/15 transition-transform duration-500 group-hover:rotate-45">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
