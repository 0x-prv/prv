import { GithubActivityChart } from "@/components/about/GithubActivityChart";
import { Arrow } from "@/components/site/Arrow";
import { ParallaxImage } from "@/components/site/ParallaxImage";
import { Reveal } from "@/components/site/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { SITE } from "@/lib/constants";

const stack = [
  { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js"] },
  { label: "Backend", items: ["Node.js", "REST APIs", "Supabase", "PostgreSQL"] },
  { label: "Web3", items: ["Solidity", "EVM", "Wagmi", "Viem", "Solana"] },
  { label: "Tools", items: ["Git", "GitHub", "Vercel", "AI-assisted development"] },
];

const focus = ["Full stack development", "AI-powered applications", "Web3 and blockchain"];

/**
 * Bio, portrait, facts, core stack and GitHub activity. Rendered as the About
 * section of the home page and as the top of the /about page.
 */
export function AboutSection({ asPage = false }: { asPage?: boolean }) {
  return (
    <section id={asPage ? undefined : "about"} aria-label="About">
      <div className={`shell grid items-center gap-10 pb-[clamp(3.5rem,7vw,5.5rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 ${asPage ? "pt-[calc(var(--header-h)+2rem)] lg:pt-[calc(var(--header-h)+3rem)]" : "border-t border-[color:var(--line)] pt-[clamp(4rem,9vw,7rem)]"}`}>
        <div>
          <PageHeader as={asPage ? "h1" : "h2"} size="section" eyebrow="About" thin="Prince Rovee" bold="Villanueva" />
          <Reveal className="mt-8 max-w-[60ch] space-y-4 text-pretty text-[1.05rem] leading-[1.7] text-mist">
            <p className="reveal-fade text-bone" style={{ ["--d" as string]: "0.2s" }}>
              {SITE.role}, working across Web3, AI and blockchain systems.
            </p>
            <p className="reveal-fade" style={{ ["--d" as string]: "0.3s" }}>
              I&apos;m a full stack developer focused on building modern digital
              products across web development, AI and blockchain.
            </p>
            <p className="reveal-fade" style={{ ["--d" as string]: "0.4s" }}>
              I work with AI-assisted development to move quickly from an idea
              to a working product, while continuously improving my
              understanding of software architecture, backend systems,
              databases, APIs and the fundamentals behind the code.
            </p>
            <p className="reveal-fade" style={{ ["--d" as string]: "0.5s" }}>
              My work ranges from premium websites and interactive web
              applications to AI-powered workflows and blockchain-based
              products.
            </p>
          </Reveal>
        </div>
        <ParallaxImage
          src="/images/profile/aboutme-head-1152.webp"
          alt={`Portrait of ${SITE.fullName}`}
          priority={asPage}
          drift={6}
          className="aspect-[4/5] w-full max-w-[26rem] bg-[#141416] justify-self-center lg:justify-self-end"
          imgClassName="object-[50%_20%]"
        />
      </div>

      <div className="shell">
        <div className="grid gap-px overflow-hidden border-y border-[color:var(--line)] bg-[color:var(--line)] md:grid-cols-3">
        <Fact title="Based in">
          <p>{SITE.location}</p>
        </Fact>
        <Fact title="Focus">
          <ul className="space-y-1">{focus.map((f) => <li key={f}>{f}</li>)}</ul>
        </Fact>
        <Fact title="Currently">
          <p>Building, learning, shipping.</p>
        </Fact>
        </div>
      </div>

      <div className="shell py-[clamp(3.5rem,7vw,5.5rem)]">
        <h3 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.75rem)] font-medium leading-[1] tracking-[-0.045em] text-bone">
          Core stack, <span className="font-serif-italic text-bone/80">used every week.</span>
        </h3>
        <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((g) => (
            <div key={g.label} className="border-t border-[color:var(--line)] pt-5">
              <dt className="text-[0.85rem] text-mist">{g.label}</dt>
              <dd className="mt-3 space-y-1.5 text-[1.05rem] text-bone">
                {g.items.map((i) => <p key={i}>{i}</p>)}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="shell pb-[clamp(3.5rem,7vw,5.5rem)]">
        <div className="rounded-[1.25rem] border border-[color:var(--line)] bg-[#0d0d0f] p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-[clamp(1.6rem,3vw,2.4rem)] font-medium tracking-[-0.04em] text-bone">
              Shipping, <span className="font-serif-italic text-bone/80">week by week.</span>
            </h3>
            <a
              href={`https://github.com/${SITE.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[color:var(--line-strong)] px-4 py-2 text-[0.9rem] text-bone transition-colors hover:border-bone/60"
            >
              @{SITE.githubUsername} on GitHub
              <Arrow className="h-3 w-3 transition-transform duration-500 group-hover:rotate-45" />
            </a>
          </div>
          <div className="mt-8">
            <GithubActivityChart />
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#08080a] py-8 md:px-8 md:first:pl-0">
      <p className="text-[0.85rem] text-mist">{title}</p>
      <div className="mt-3 text-[1.15rem] tracking-[-0.01em] text-bone">{children}</div>
    </div>
  );
}
