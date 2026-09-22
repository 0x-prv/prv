"use client";

import { useState } from "react";
import { Anton } from "next/font/google";
import { motion, type Variants } from "framer-motion";

const display = Anton({ subsets: ["latin"], weight: "400" });

const metal =
  "bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent";

const projects = [
  {
    title: "First 3D Portfolio",
    type: "3D Website",
    description:
      "An immersive 3D portfolio experience built with Three.js, blending interactive scenes with smooth navigation to showcase projects in a unique way.",
    tags: ["3D", "Three.js", "Portfolio"],
    gif: "/images/projects/3Dportfolio.gif",
    url: "https://prvport.vercel.app/",
  },
  {
    title: "Bobby Hood",
    type: "Web App",
    description:
      "Independent Next.js project with a cinematic, outlaw-inspired aesthetic, built around bold typography and a distinct visual identity.",
    tags: ["Next.js", "UI/UX"],
    gif: "/images/projects/bobbyhood.gif",
    url: "https://bobbyhood.online/",
  },
  {
    title: "Makeup Artist Portfolio",
    type: "Portfolio Website",
    description:
      "Clean, elegant portfolio site built for a makeup artist to showcase their work, booking details, and client gallery in a refined layout.",
    tags: ["Portfolio", "Design"],
    gif: "/images/projects/Makeupartistport.gif",
    url: "https://www.makeupbymissy.xyz/",
  },
  {
    title: "OwlScope",
    type: "Blockchain Intelligence",
    description:
      "Subscription SaaS platform for on-chain analytics across the Solana ecosystem, surfacing token behavior and market intelligence in real time.",
    tags: ["SaaS", "Solana", "Analytics"],
    gif: "/images/projects/Owlscope.gif",
    url: "https://owlscope.site/",
  },
  {
    title: "TAKTIKA",
    type: "Hackathon Project",
    description:
      "Next.js and Node.js monorepo built for a World Cup sports market intelligence hackathon, combining live data with a fan-focused interface.",
    tags: ["Hackathon", "Next.js", "Node.js"],
    gif: "/images/projects/taktika.gif",
    url: "https://taktika-web.vercel.app/",
  },
  {
    title: "UGC Portfolio",
    type: "Creator Portfolio",
    description:
      "Portfolio site built to showcase user-generated content work and case studies, presenting campaigns and results in a clear, visual format.",
    tags: ["Portfolio", "UGC"],
    gif: "/images/projects/UGCportfolio.gif",
    url: "https://www.opsmiming.co/",
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-4 pb-24 pt-6 sm:px-6 lg:pb-32 lg:pt-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-[10%] h-[min(60vw,480px)] w-[min(60vw,480px)] rounded-full blur-3xl"
        style={{
          background:
            "color-mix(in oklab, var(--page-accent, #7c3aed) 10%, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Featured Projects
          </p>

          <h2
            className={`${display.className} ${metal} mt-4 text-[clamp(2rem,5vw,3.5rem)] uppercase leading-[1.05] tracking-[-0.01em]`}
          >
            Selected Work
            <br />
            & Case Studies.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
            A focused sample of product pages, marketplaces, dashboards, and
            conversion-driven web experiences I&apos;ve designed and built
            end to end.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={project.title}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/40 backdrop-blur-2xl transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.05] ${
                  isOpen ? "border-white/20 bg-white/[0.05]" : ""
                }`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-950">
                  {project.gif ? (
                    <img
                      src={project.gif}
                      alt={`${project.title} project preview`}
                      loading="lazy"
                      className={`h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.05] ${
                        isOpen ? "scale-[1.05]" : ""
                      }`}
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Visit ${project.title}`}
                    className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-zinc-300 backdrop-blur-md transition-all duration-500 ease-out hover:border-white/40 hover:text-white group-hover:rotate-45 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-4 w-4"
                    >
                      <path
                        d="M7 17 17 7M8 7h9v9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300">
                      {project.type}
                    </p>
                    <h3
                      className={`${display.className} ${metal} mt-1 text-2xl uppercase leading-none tracking-[-0.01em]`}
                    >
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div
                  className={`grid px-6 transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:px-6 group-hover:py-6 ${
                    isOpen ? "grid-rows-[1fr] px-6 py-6" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`text-sm leading-6 text-zinc-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                        isOpen ? "opacity-100" : ""
                      }`}
                    >
                      {project.description}
                    </p>

                    <div
                      className={`mt-4 flex flex-wrap gap-2 opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100 ${
                        isOpen ? "opacity-100" : ""
                      }`}
                    >
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-zinc-300 transition-colors group-hover:border-white/20 group-hover:text-white"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 opacity-0 transition-opacity delay-150 duration-300 hover:text-white group-hover:opacity-100 ${
                        isOpen ? "opacity-100" : ""
                      }`}
                    >
                      View Live Project
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-3.5 w-3.5"
                      >
                        <path
                          d="M7 17 17 7M8 7h9v9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}