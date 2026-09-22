"use client";

import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiSupabase,
  SiPostgresql,
  SiDocker,
  SiN8N,
  SiGithub,
  SiVercel,
} from "react-icons/si";

const techs = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Supabase", icon: SiSupabase },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Docker", icon: SiDocker },
  { name: "n8n", icon: SiN8N },
  { name: "GitHub", icon: SiGithub },
  { name: "Vercel", icon: SiVercel },
];

export default function TechMarquee() {
  return (
    <section className="relative w-full overflow-hidden border-y border-white/10 py-7">
      <div className="flex w-max animate-marquee gap-14">
        {[...techs, ...techs].map(({ name, icon: Icon }, index) => (
          <div
            key={`${name}-${index}`}
            className="flex items-center gap-4 text-zinc-300/80 transition-colors hover:text-white"
          >
            <Icon className="h-9 w-9 shrink-0" />

            <span className="whitespace-nowrap text-lg font-medium tracking-wide">
              {name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}