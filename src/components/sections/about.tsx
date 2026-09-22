"use client";

import { Anton } from "next/font/google";
import { motion } from "framer-motion";

const display = Anton({ subsets: ["latin"], weight: "400" });

const metal =
  "bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent";

// oblong mask, mas mataas kesa lapad — ito ang gagawa ng smooth oval fade
// sa gilid ng picture, katulad ng ginamit sa Hero.jsx
const portraitMask = {
  WebkitMaskImage:
    "radial-gradient(ellipse 55% 62% at 50% 45%, #000 60%, transparent 100%)",
  maskImage:
    "radial-gradient(ellipse 55% 62% at 50% 45%, #000 60%, transparent 100%)",
};

const stack = [
  {
    label: "Frontend",
    items: "Next.js · React · TypeScript · Tailwind CSS",
  },
  {
    label: "Backend",
    items: "Node.js · REST APIs · Supabase · PostgreSQL",
  },
  {
    label: "Web3",
    items: "Solidity · EVM · Wagmi · Viem",
  },
  {
    label: "Tools",
    items: "Git · GitHub · Vercel · AI-Assisted Development",
  },
];

export function About() {
  return (
   <section
  id="about"
  className="relative -mt-6 overflow-hidden px-4 pb-24 pt-0 sm:px-6 lg:-mt-10 lg:pb-32 lg:pt-2"
>
      <div
        aria-hidden
        className="pointer-events-none absolute right-[10%] top-[10%] h-[min(60vw,480px)] w-[min(60vw,480px)] rounded-full blur-3xl"
        style={{
          background:
            "color-mix(in oklab, var(--page-accent, #7c3aed) 10%, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* top: photo + intro */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative aspect-[3/4] w-full lg:aspect-[4/5.5]"
          >
            {/* blue accent glow sa likod ng picture — perfect circle, naka-contain */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[85%] -translate-x-1/2 -translate-y-1/2"
              style={{
                background:
                  "radial-gradient(circle, rgba(56,189,248,0.55) 0%, rgba(56,189,248,0.28) 30%, rgba(56,189,248,0.1) 55%, transparent 78%)",
              }}
            />

            {/* masked image wrapper — ito ang gumagawa ng oblong fade, walang hard edge */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={portraitMask}
            >
              <img
                src="/images/profile/aboutme.png"
                alt="Portrait of Prince Villanueva"
                className="absolute bottom-0 left-1/2 h-[115%] w-auto max-w-none -translate-x-1/2 object-contain"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-zinc-500">
              About Me
            </p>

            <h2
              className={`${display.className} ${metal} text-[clamp(2.25rem,5vw,3.75rem)] uppercase leading-[1.1] tracking-[0.01em]`}
            >
              Prince Rovee
              <br />
              Villanueva
            </h2>

            <p className="mt-4 text-base font-semibold uppercase tracking-[0.2em] text-zinc-300 sm:text-lg">
              Full Stack Developer
            </p>
            <p className="mt-1 text-sm uppercase tracking-[0.25em] text-zinc-500 sm:text-base">
              Web Dev · AI · Blockchain Systems
            </p>

            <div className="mt-6 space-y-4 text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
              <p>
                I&apos;m a full-stack developer focused on building modern
                digital products across the web development, AI, and blockchain.
              </p>
              <p>
                I work with AI-assisted development to move quickly from an
                idea to a working product, while continuously improving my
                understanding of software architecture, backend systems,
                databases, APIs, and the fundamentals behind the code.
              </p>
              <p>
                My work ranges from premium websites and interactive web
                applications to AI-powered workflows and blockchain-based
                products.
              </p>
            </div>
          </motion.div>
        </div>

        {/* profile + core stack cards */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-16 grid gap-6 lg:grid-cols-2"
        >
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Profile
            </p>

            <div className="mt-5 space-y-5">
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.18em] text-zinc-500">
                  Based In
                </p>
                <p className="mt-1 text-sm font-medium text-white sm:text-base">
                  Manila, Philippines
                </p>
              </div>

              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.18em] text-zinc-500">
                  Focus
                </p>
                <div className="mt-1 space-y-1">
                  <p className="text-sm font-medium text-white sm:text-base">
                    Full Stack Development
                  </p>
                  <p className="text-sm font-medium text-white sm:text-base">
                    AI-Powered Applications
                  </p>
                  <p className="text-sm font-medium text-white sm:text-base">
                    Web3 & Blockchain
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.18em] text-zinc-500">
                  Currently
                </p>
                <p className="mt-1 text-sm font-medium text-white sm:text-base">
                  Building · Learning · Shipping
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Core Stack
            </p>

            <div className="mt-5 space-y-5">
              {stack.map((group) => (
                <div key={group.label}>
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-zinc-500">
                    {group.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-white sm:text-base">
                    {group.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* approach */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-16 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Approach
          </p>

          <div className="mt-4 max-w-3xl space-y-4 text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
            <p>
              I believe the best way to learn software development is to
              build real things.
            </p>
            <p>
              Every project is an opportunity to understand a system more
              deeply, from how a user interacts with an interface to how
              data moves through the backend and how the different pieces
              connect together.
            </p>
            <p>
              I&apos;m interested in building products that are not only
              visually strong, but functional, useful, and built with room
              to grow.
            </p>
          </div>
        </motion.div>

        {/* open to + cta */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-16 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Open To
          </p>
          <p className="mt-2 text-sm font-medium text-white sm:text-base">
            Freelance Projects · Full-Stack Opportunities · Web3 · AI Products
          </p>

          <a
            href="/contact"
            className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-sm bg-gradient-to-b from-zinc-100 to-zinc-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-black shadow-[0_12px_30px_-12px_rgba(255,255,255,0.35)] transition duration-300 hover:-translate-y-0.5"
          >
            Let&apos;s Build Something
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
        </motion.div>
      </div>
    </section>
  );
}