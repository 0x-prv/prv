"use client";

import { useState } from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { cardH3, display } from "@/components/ui/Type";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/ui/PageHeader";



const steps = [
  {
    number: "01",
    label: "Discover",
    title: "Start with understanding.",
    description:
      "Before the design or code begins, I take time to understand what we're actually trying to build. I break the idea down into its core requirements, define the direction, and identify the technical pieces that will eventually need to work together.",
    tags: "Brief · Research · Goals · Requirements · Direction",
  },
  {
    number: "02",
    label: "Structure",
    title: "Turn the idea into a system.",
    description:
      "Once the direction is clear, I think about how the product should actually work. This is where ideas become user flows, page structures, features, data, and technical decisions such as databases, APIs, authentication, and integrations.",
    tags: "User Flows · Architecture · Database · APIs · Features",
  },
  {
    number: "03",
    label: "Design",
    title: "Shape the experience.",
    description:
      "I translate the structure into a visual direction that reflects the identity and purpose of the project. Layout, typography, spacing, hierarchy, motion, and interaction all work together to create an experience that feels deliberate.",
    tags: "UI · UX · Typography · Interaction · Visual System",
  },
  {
    number: "04",
    label: "Build",
    title: "Turn the concept into code.",
    description:
      "I build the interface and connect it to the systems underneath it, from frontend components and responsive layouts to databases, APIs, authentication, AI integrations, and blockchain functionality when required.",
    tags: "Next.js · React · TypeScript · Databases · APIs",
  },
  {
    number: "05",
    label: "Test",
    title: "Break it before the users do.",
    description:
      "Once the core product is working, I go through the experience from the perspective of a real user, looking for broken interactions, unexpected behavior, layout issues, performance problems, and anything that feels unfinished.",
    tags: "Testing · Debugging · Responsive QA · Performance",
  },
  {
    number: "06",
    label: "Refine",
    title: "Sweat the details.",
    description:
      "The first working version is not necessarily the finished version. I refine interactions, spacing, typography, responsiveness, performance, copy, and visual consistency while addressing feedback from testing and review.",
    tags: "Iteration · Feedback · Polish · Optimization",
  },
  {
    number: "07",
    label: "Ship",
    title: "Make it real.",
    description:
      "When everything is ready, the product moves from development into the real world. I handle the final preparation for deployment, connect the necessary services, and configure the production environment.",
    tags: "Deploy · Launch · Monitor · Iterate",
  },
];

export function Process() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="process"
      className="relative overflow-hidden px-4 pb-24 pt-6 sm:px-6 lg:pb-32 lg:pt-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-[10%] top-[15%] h-[min(60vw,480px)] w-[min(60vw,480px)] rounded-full blur-3xl"
        style={{
          background:
            "color-mix(in oklab, var(--page-accent, #ff6a3d) 10%, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* intro */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <PageHeader
            centered
            eyebrow="My Process"
            thin="From the first idea"
            bold="to something real."
          />

          <div className="mx-auto mt-7 max-w-2xl space-y-4 text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
            <p>
              I don&apos;t see a project as simply a list of features to
              build. Every product starts with a problem, an idea, or a
              vision that needs to be understood before it can be turned
              into software.
            </p>
            <p>
              My process is built around taking that initial idea, giving
              it structure, shaping the experience, and gradually turning
              it into a working product.
            </p>
          </div>
        </motion.div>

        {/* steps */}
        <div className="mt-16 flex flex-wrap justify-center gap-6">
          {steps.map((step, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.1,
                  ease: "easeOut",
                }}
                className={`group w-full rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition duration-300 hover:border-white/20 hover:bg-white/[0.05] sm:w-[calc(50%-0.75rem)] sm:p-8 lg:w-[calc(33.333%-1rem)] ${
                  isOpen ? "border-white/20 bg-white/[0.05]" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-5 text-left"
                >
                  <p
                    className={`${display} shrink-0 text-4xl text-white/15 transition duration-300 group-hover:text-white/30 sm:text-5xl ${
                      isOpen ? "text-white/30" : ""
                    }`}
                  >
                    {step.number}
                  </p>

                  <div className="min-w-0 flex-1 text-left">
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-zinc-500">
                      {step.label}
                    </p>
                    <h3 className={`${cardH3} mt-1.5 text-balance`}>
                      {step.title}
                    </h3>
                  </div>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`mt-4 text-left text-sm leading-6 text-zinc-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                        isOpen ? "opacity-100" : ""
                      }`}
                    >
                      {step.description}
                    </p>

                    <p
                      className={`mt-5 text-left text-[0.65rem] uppercase tracking-[0.18em] text-zinc-500 opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100 ${
                        isOpen ? "opacity-100" : ""
                      }`}
                    >
                      {step.tags}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* closing cta */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-20 text-center"
        >
          <PageHeader
            centered
            size="section"
            bold="Built to move forward."
            description="The process may begin with a simple idea, but the goal is always the same: turn that idea into something useful, functional, and ready for the real world."
          />

          <p className="mt-10 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-zinc-500">
            Have an idea in mind?
          </p>

          <div className="mt-4 flex justify-center">
            <ActionButton href="/contact" variant="primary">
              Let&apos;s Build Something Real
            </ActionButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}