"use client";

import { useEffect, useState } from "react";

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

export function GithubActivityChart() {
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
      <div className="flex h-[180px] items-center justify-center text-xs text-mist">
        Loading chart…
      </div>
    );
  }

  if (status === "error" || !data) {
    return (
      <div className="flex h-[180px] items-center justify-center text-xs text-mist">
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
            <p className="text-[0.8rem] text-mist">
              Contributions · {currentYear}
            </p>
          </div>
          <p className="mt-2 text-3xl font-bold tabular-nums text-bone sm:text-4xl">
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
          className="w-full sm:min-w-[560px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ghAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--page-accent, #ff6a3d)"
                stopOpacity="0.35"
              />
              <stop
                offset="100%"
                stopColor="var(--page-accent, #ff6a3d)"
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
            stroke="var(--page-accent, #ff6a3d)"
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
              fill="var(--page-accent, #ff6a3d)"
              filter="url(#ghGlow)"
            />
          ) : null}
        </svg>
      </div>

      {/* footer stats */}
      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[color:var(--line)] pt-5">
        <div>
          <p className="text-[0.8rem] text-mist">
            Current Streak
          </p>
          <p className="mt-1 text-sm font-semibold text-bone sm:text-base">
            {streak} {streak === 1 ? "day" : "days"}
          </p>
        </div>
        <div>
          <p className="text-[0.8rem] text-mist">
            Best Day
          </p>
          <p className="mt-1 text-sm font-semibold text-bone sm:text-base">
            {bestDay.count} commits
          </p>
        </div>
        <div>
          <p className="text-[0.8rem] text-mist">
            Last 8 Weeks
          </p>
          <p className="mt-1 text-sm font-semibold text-bone sm:text-base">
            {last8Sum.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
