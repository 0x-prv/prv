/**
 * Single source of truth for the work index, the /projects page and the
 * project count in the nav. Repo links are only set where a public repository
 * on github.com/0x-prv matches the project; nothing here is invented.
 */
export type Project = {
  slug: string;
  title: string;
  /** What the thing is, in a couple of words. */
  kind: string;
  summary: string;
  description: string;
  stack: string[];
  live: string;
  repo?: string;
  /** Lightweight loop cut from the original screen recording. */
  preview: string;
  poster: string;
  /** Each project carries its own colour into the preview and panel. */
  tone: { bg: string; ink: string; accent: string };
};

export const projects: Project[] = [
  {
    slug: "prvport",
    title: "First 3D Portfolio",
    kind: "3D website",
    summary: "A portfolio you fly through, built in Three.js.",
    description:
      "An immersive 3D portfolio experience built with Three.js, blending interactive scenes with smooth navigation to showcase projects in a unique way.",
    stack: ["Three.js", "React Three Fiber", "Next.js", "GLSL"],
    live: "https://prvport.vercel.app/",
    repo: "https://github.com/0x-prv/prvport",
    preview: "/images/projects/preview/prvport.mp4",
    poster: "/images/projects/preview/prvport.webp",
    tone: { bg: "#06121f", ink: "#dbe9ff", accent: "#4ea8ff" },
  },
  {
    slug: "bobby-hood",
    title: "Bobby Hood",
    kind: "Web app",
    summary: "A cinematic, outlaw-inspired character world.",
    description:
      "Independent Next.js project with a cinematic, outlaw-inspired aesthetic, built around bold typography and a distinct visual identity.",
    stack: ["Next.js", "TypeScript", "UI/UX", "Motion"],
    live: "https://bobbyhood.online/",
    repo: "https://github.com/0x-prv/bobby-hood",
    preview: "/images/projects/preview/bobby-hood.mp4",
    poster: "/images/projects/preview/bobby-hood.webp",
    tone: { bg: "#0d1406", ink: "#eef7d8", accent: "#b6f23a" },
  },
  {
    slug: "owlscope",
    title: "OwlScope",
    kind: "Blockchain intelligence",
    summary: "On-chain analytics for the Solana ecosystem.",
    description:
      "Subscription SaaS platform for on-chain analytics across the Solana ecosystem, surfacing token behavior and market intelligence in real time.",
    stack: ["Solana", "SaaS", "Analytics", "TypeScript"],
    live: "https://owlscope.site/",
    repo: "https://github.com/0x-prv/owlscope",
    preview: "/images/projects/preview/owlscope.mp4",
    poster: "/images/projects/preview/owlscope.webp",
    tone: { bg: "#f2f1ee", ink: "#141414", accent: "#c8102e" },
  },
  {
    slug: "taktika",
    title: "TAKTIKA",
    kind: "Hackathon build",
    summary: "Sports market intelligence for the World Cup.",
    description:
      "Next.js and Node.js monorepo built for a World Cup sports market intelligence hackathon, combining live data with a fan-focused interface.",
    stack: ["Next.js", "Node.js", "Monorepo", "Live data"],
    live: "https://taktika-web.vercel.app/",
    repo: "https://github.com/0x-prv/taktika",
    preview: "/images/projects/preview/taktika.mp4",
    poster: "/images/projects/preview/taktika.webp",
    tone: { bg: "#0b1020", ink: "#e7ebf7", accent: "#f5a524" },
  },
  {
    slug: "getfades",
    title: "GET FADES",
    kind: "Barbershop website",
    summary: "A bold, premium site for a barbershop brand.",
    description:
      "A bold, modern barbershop website featuring a striking visual identity, interactive service sections, smooth animations, and a premium digital experience.",
    stack: ["Web design", "UI/UX", "JavaScript", "Animation"],
    live: "https://getfades.com/",
    repo: "https://github.com/0x-prv/getfades",
    preview: "/images/projects/preview/getfades.mp4",
    poster: "/images/projects/preview/getfades.webp",
    tone: { bg: "#0a0a0a", ink: "#f4f4f4", accent: "#e23b2e" },
  },
  {
    slug: "makeup-artist",
    title: "Makeup Artist Portfolio",
    kind: "Portfolio website",
    summary: "A refined booking-ready portfolio for a makeup artist.",
    description:
      "Clean, elegant portfolio site built for a makeup artist to showcase their work, booking details, and client gallery in a refined layout.",
    stack: ["Portfolio", "Design", "Responsive"],
    live: "https://www.makeupbymissy.xyz/",
    preview: "/images/projects/preview/makeup-artist.mp4",
    poster: "/images/projects/preview/makeup-artist.webp",
    tone: { bg: "#e9e6de", ink: "#1d2a26", accent: "#2f7d6b" },
  },
  {
    slug: "ugc-portfolio",
    title: "UGC Portfolio",
    kind: "Creator portfolio",
    summary: "Campaigns and case studies for a content creator.",
    description:
      "Portfolio site built to showcase user-generated content work and case studies, presenting campaigns and results in a clear, visual format.",
    stack: ["Portfolio", "UGC", "Editorial layout"],
    live: "https://www.opsmiming.co/",
    preview: "/images/projects/preview/ugc-portfolio.mp4",
    poster: "/images/projects/preview/ugc-portfolio.webp",
    tone: { bg: "#efede8", ink: "#161616", accent: "#5cb8b2" },
  },
];
