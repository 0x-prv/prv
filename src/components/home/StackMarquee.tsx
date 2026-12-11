import {
  SiDocker, SiGithub, SiN8N, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact,
  SiSolana, SiSolidity, SiSupabase, SiTailwindcss, SiThreedotjs, SiTypescript, SiVercel,
} from "react-icons/si";

const techs = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Three.js", icon: SiThreedotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Supabase", icon: SiSupabase },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Solidity", icon: SiSolidity },
  { name: "Solana", icon: SiSolana },
  { name: "Docker", icon: SiDocker },
  { name: "n8n", icon: SiN8N },
  { name: "GitHub", icon: SiGithub },
  { name: "Vercel", icon: SiVercel },
];

/** The everyday toolkit, drifting slowly; pauses on hover. */
export function StackMarquee() {
  return (
    <section aria-label="Tools I use" className="group relative overflow-hidden border-y border-[color:var(--line)] py-8 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <ul className="flex w-max animate-marquee gap-14 [animation-duration:48s] group-hover:[animation-play-state:paused]">
        {[...techs, ...techs].map(({ name, icon: Icon }, i) => (
          <li key={`${name}-${i}`} aria-hidden={i >= techs.length} className="flex items-center gap-3 text-mist transition-colors duration-300 hover:text-bone">
            <Icon className="h-6 w-6 shrink-0" aria-hidden />
            <span className="whitespace-nowrap text-[1.05rem] tracking-[-0.01em]">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
