"use client";

import { useEffect, useState } from "react";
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

const GITHUB_USERNAME = "0x-prv";

type DayContribution = {
  date: string;
  count: number;
  level: number;
};

type ContributionsResponse = {
  total: Record<string, number>;
  contributions: DayContribution[];
};

type WeekPoint = {
  weekStart: string;
  total: number;
};

function getWeeklyTotals(days: DayContribution[]): WeekPoint[] {
  const weeks: WeekPoint[] = [];
  for (let i = 0; i < days.length; i += 7) {
    const chunk = days.slice(i, i + 7);
    if (chunk.length === 0) continue;
    const total = chunk.reduce((sum, d) => sum + d.count, 0);
    weeks.push({ weekStart: chunk[0].date, total });
  }
  return weeks;
}

function getCurrentStreak(days: DayContribution[]): number {
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x},${points[0].y}`;

  let d = `M ${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midX = (prev.x + curr.x) / 2;
    const midY = (prev.y + curr.y) / 2;
    d += ` Q ${prev.x},${prev.y} ${midX},${midY}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x},${last.y}`;
  return d;
}

const CHART_WIDTH = 640;
const CHART_HEIGHT = 180;
const CHART_PAD_X = 8;
const CHART_PAD_TOP = 16;
const CHART_PAD_BOTTOM = 8;
const WEEKS_SHOWN = 16;

function GithubActivityChart() {
  const [data, setData] = useState<ContributionsResponse | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );

  useEffect(() => {
    let cancelled = false;

    fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((json: ContributionsResponse) => {
        if (!cancelled) {
          setData(json);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="flex h-[180px] items-center justify-center text-xs uppercase tracking-[0.2em] text-zinc-600">
        Loading chart…
      </div>
    );
  }

  if (status === "error" || !data) {
    return (
      <div className="flex h-[180px] items-center justify-center text-xs uppercase tracking-[0.2em] text-zinc-600">
        Unable to load GitHub data
      </div>
    );
  }

  const weeklyTotals = getWeeklyTotals(data.contributions).slice(
    -WEEKS_SHOWN
  );
  const maxValue = Math.max(1, ...weeklyTotals.map((w) => w.total));

  const innerWidth = CHART_WIDTH - CHART_PAD_X * 2;
  const innerHeight = CHART_HEIGHT - CHART_PAD_TOP - CHART_PAD_BOTTOM;

  const points = weeklyTotals.map((w, i) => {
    const x =
      CHART_PAD_X +
      (weeklyTotals.length === 1
        ? 0
        : (i / (weeklyTotals.length - 1)) * innerWidth);
    const y =
      CHART_PAD_TOP + innerHeight - (w.total / maxValue) * innerHeight;
    return { x, y };
  });

  const linePath = buildSmoothPath(points);
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x},${
          CHART_HEIGHT - CHART_PAD_BOTTOM
        } L ${points[0].x},${CHART_HEIGHT - CHART_PAD_BOTTOM} Z`
      : "";

  const currentYear = String(new Date().getFullYear());
  const totalThisYear =
    data.total[currentYear] ??
    Object.values(data.total).reduce((a, b) => a + b, 0);

  const streak = getCurrentStreak(data.contributions);

  const last8 = weeklyTotals.slice(-8);
  const prev8 = weeklyTotals.slice(-16, -8);
  const last8Sum = last8.reduce((a, w) => a + w.total, 0);
  const prev8Sum = prev8.reduce((a, w) => a + w.total, 0);
  const percentChange =
    prev8Sum === 0
      ? last8Sum > 0
        ? 100
        : 0
      : Math.round(((last8Sum - prev8Sum) / prev8Sum) * 100);
  const isUp = percentChange >= 0;

  const bestDay = data.contributions.reduce(
    (best, d) => (d.count > best.count ? d : best),
    { date: "", count: 0, level: 0 } as DayContribution
  );

  return (
    <div>
      {/* ticker header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-zinc-500">
              Contributions · {currentYear}
            </p>
          </div>
          <p className="mt-2 text-3xl font-bold tabular-nums text-white sm:text-4xl">
            {totalThisYear.toLocaleString()}
          </p>
        </div>

        <div
          className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold tabular-nums ${
            isUp
              ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
              : "border-red-400/30 bg-red-400/10 text-red-400"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className={`h-3.5 w-3.5 ${isUp ? "" : "rotate-180"}`}
          >
            <path
              d="M12 19V5M5 12l7-7 7 7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {Math.abs(percentChange)}% / 8w
        </div>
      </div>

      {/* chart */}
      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          className="w-full min-w-[560px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ghAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--page-accent, #38bdf8)"
                stopOpacity="0.35"
              />
              <stop
                offset="100%"
                stopColor="var(--page-accent, #38bdf8)"
                stopOpacity="0"
              />
            </linearGradient>
            <filter id="ghGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* baseline grid */}
          {[0.25, 0.5, 0.75].map((frac) => (
            <line
              key={frac}
              x1={CHART_PAD_X}
              x2={CHART_WIDTH - CHART_PAD_X}
              y1={CHART_PAD_TOP + innerHeight * frac}
              y2={CHART_PAD_TOP + innerHeight * frac}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          ))}

          <path d={areaPath} fill="url(#ghAreaFill)" />
          <path
            d={linePath}
            fill="none"
            stroke="var(--page-accent, #38bdf8)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#ghGlow)"
          />

          {points.length > 0 ? (
            <circle
              cx={points[points.length - 1].x}
              cy={points[points.length - 1].y}
              r="3.5"
              fill="var(--page-accent, #38bdf8)"
              filter="url(#ghGlow)"
            />
          ) : null}
        </svg>
      </div>

      {/* footer stats */}
      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.18em] text-zinc-500">
            Current Streak
          </p>
          <p className="mt-1 text-sm font-semibold text-white sm:text-base">
            {streak} {streak === 1 ? "day" : "days"}
          </p>
        </div>
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.18em] text-zinc-500">
            Best Day
          </p>
          <p className="mt-1 text-sm font-semibold text-white sm:text-base">
            {bestDay.count} commits
          </p>
        </div>
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.18em] text-zinc-500">
            Last 8 Weeks
          </p>
          <p className="mt-1 text-sm font-semibold text-white sm:text-base">
            {last8Sum.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}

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

        {/* github activity — crypto-style chart */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mt-16 overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--page-accent, #38bdf8)" }}
          />

          <div className="relative z-10 mb-2 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              GitHub Activity
            </p>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-zinc-300 transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
            >
              @{GITHUB_USERNAME}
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

          <div className="relative z-10 mt-4 rounded-xl border border-white/5 bg-black/20 p-5">
            <GithubActivityChart />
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