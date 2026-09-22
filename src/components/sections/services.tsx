"use client";

import { useState } from "react";
import { Anton } from "next/font/google";
import { motion } from "framer-motion";

const display = Anton({ subsets: ["latin"], weight: "400" });

const metal =
  "bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent";

const services = [
  {
    number: "01",
    title: "Web Development",
    tagline: "Websites that feel like products.",
    description:
      "I build modern websites and web applications with a focus on strong visual identity, responsive experiences, and purposeful interaction. Every build is designed around the brand, audience, and goal rather than a generic template, from marketing sites and portfolios to complex, data-driven dashboards.",
    highlights: [
      "Custom, responsive UI built from scratch",
      "SEO-friendly, fast-loading pages",
      "Animations and micro-interactions that feel intentional",
      "Ongoing support after launch",
    ],
    stack: ["NEXT.JS", "REACT", "TYPESCRIPT", "TAILWIND CSS", "FRAMER MOTION"],
  },
  {
    number: "02",
    title: "UI / UX & Interaction",
    tagline: "Design that guides, not just decorates.",
    description:
      "Before a single line of code is written, I think through how a product should feel to use. I design layouts, flows, and interactions that make a product intuitive, reduce friction, and give every screen a clear purpose and identity.",
    highlights: [
      "Wireframes and user flow mapping",
      "Visual design systems and component libraries",
      "Motion and micro-interaction design",
      "Accessibility and usability considerations",
    ],
    stack: ["FIGMA", "DESIGN SYSTEMS", "PROTOTYPING", "MOTION DESIGN"],
  },
  {
    number: "03",
    title: "Full-Stack Systems",
    tagline: "The interface is only the beginning.",
    description:
      "Behind every good product is a system that keeps everything connected. I build the backend layer that brings together databases, APIs, authentication, payments, and application logic into a single working product that can grow with real users.",
    highlights: [
      "Database design and API architecture",
      "User authentication and access control",
      "Payment and third-party integrations",
      "Scalable, maintainable backend logic",
    ],
    stack: ["POSTGRESQL", "SUPABASE", "REST APIS", "AUTHENTICATION", "NODE.JS"],
  },
  {
    number: "04",
    title: "AI & Automation",
    tagline: "Turning ideas into intelligent workflows.",
    description:
      "AI becomes useful when it solves a real problem. I integrate AI into products and workflows to automate repetitive tasks, process information, generate content, and create more capable user experiences that save time and reduce manual work.",
    highlights: [
      "AI chatbots and support agents",
      "Content and document automation pipelines",
      "Custom AI agents connected to your tools",
      "API integrations with LLM providers",
    ],
    stack: ["LLMS", "AI APIS", "AUTOMATION", "AI AGENTS", "MCP"],
  },
  {
    number: "05",
    title: "Web3 & Blockchain",
    tagline: "Building for an on-chain world.",
    description:
      "I create Web3 applications that connect familiar digital experiences with blockchain infrastructure. From wallet interactions to smart-contract-powered products, I focus on making on-chain functionality feel simple and intuitive for everyday users.",
    highlights: [
      "Wallet connection and on-chain transactions",
      "NFT platforms and token-based products",
      "Smart contract integration",
      "Solana and EVM-based applications",
    ],
    stack: ["SOLIDITY", "EVM", "SOLANA", "WAGMI", "VIEM"],
  },
  {
    number: "06",
    title: "Deployment & Optimization",
    tagline: "Getting it live, and keeping it fast.",
    description:
      "A finished product still needs a stable home and a reason to keep performing well. I handle deployment, hosting configuration, and performance tuning so the product loads fast, stays reliable, and is ready to scale as usage grows.",
    highlights: [
      "Production deployment and hosting setup",
      "Performance and load-time optimization",
      "Monitoring and error tracking",
      "Post-launch maintenance and iteration",
    ],
    stack: ["VERCEL", "CI/CD", "PERFORMANCE", "MONITORING"],
  },
];

export function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="relative overflow-hidden px-4 pb-24 pt-0 sm:px-6 lg:pb-32 lg:pt-2"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[8%] h-[min(60vw,480px)] w-[min(60vw,480px)] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "color-mix(in oklab, var(--page-accent, #7c3aed) 10%, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
          Services
        </p>

        <h2
          className={`${display.className} ${metal} mx-auto max-w-4xl text-[clamp(2rem,5.5vw,3.75rem)] uppercase leading-[0.95] tracking-[-0.01em]`}
        >
          I build digital products
          <br />
          from idea to launch.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
          Good digital products need more than a polished interface. They
          need clear thinking, reliable systems, and technology that serves a
          purpose. I work across frontend, backend, AI, and blockchain to
          turn ideas into functional digital experiences, from focused
          websites and interactive applications to more complex products
          built around data, automation, and on-chain infrastructure.
        </p>

        <div className="mt-16 flex flex-col gap-6">
          {services.map((service, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
                className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 text-left shadow-2xl shadow-black/40 backdrop-blur-2xl transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.05] sm:p-9 ${
                  isOpen ? "border-white/20 bg-white/[0.05]" : ""
                }`}
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                    isOpen ? "opacity-100" : ""
                  }`}
                />

                {/* landscape header: number kaliwa, title/tagline kanan — buong header pwede na i-tap */}
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-6 text-left"
                >
                  <p
                    className={`${display.className} shrink-0 text-5xl text-white/15 transition duration-300 group-hover:text-white/30 sm:text-6xl ${
                      isOpen ? "text-white/30" : ""
                    }`}
                  >
                    {service.number}
                  </p>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                      {service.title}
                    </p>
                    <h3
                      className={`${display.className} ${metal} mt-1 text-xl uppercase leading-none tracking-[-0.01em] sm:text-2xl`}
                    >
                      {service.tagline}
                    </h3>
                  </div>
                </button>

                {/* expand content — hover sa desktop, tap sa mobile */}
                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`mt-6 border-t border-white/10 pt-6 opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100 ${
                        isOpen ? "opacity-100" : ""
                      }`}
                    >
                      <p className="text-sm leading-7 text-zinc-400 sm:text-base">
                        {service.description}
                      </p>

                      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                        {service.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-sm leading-6 text-zinc-300"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                            {point}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {service.stack.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-zinc-300 transition-colors group-hover:border-white/20 group-hover:text-white ${
                              isOpen ? "border-white/20 text-white" : ""
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  aria-hidden
                  className={`pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
                    isOpen ? "opacity-100" : ""
                  }`}
                  style={{
                    background:
                      "color-mix(in oklab, var(--page-accent, #7c3aed) 25%, transparent)",
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        <div className="mt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Have an idea worth building?
          </p>
          <h3
            className={`${display.className} ${metal} mt-3 text-3xl uppercase leading-none tracking-[-0.01em] sm:text-4xl`}
          >
            Let&apos;s turn it into something real.
          </h3>

          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-sm bg-gradient-to-b from-zinc-100 to-zinc-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-black shadow-[0_12px_30px_-12px_rgba(255,255,255,0.35)] transition duration-300 hover:-translate-y-0.5"
          >
            Start a Project
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
            >
              <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}