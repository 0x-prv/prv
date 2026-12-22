import type { IconType } from "react-icons";
import {
  SiDocker, SiGithub, SiN8N, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact,
  SiSolana, SiSolidity, SiSupabase, SiTailwindcss, SiThreedotjs, SiTypescript, SiVercel,
} from "react-icons/si";

/** The everyday toolkit, shown as a drifting strip. */
export const TOOLS: { name: string; icon: IconType }[] = [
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
