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
    slug: "queen-seaweed-chips",
    title: "Queen Seaweed Chips",
    kind: "E-commerce website",
    summary: "An online shop for a seaweed chips brand.",
    description:
      "Storefront for a seaweed chips brand with 12 flavors: filter by flavor, build your own Royal Box with a live preview, a cart and checkout flow, and a reseller program page.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    live: "https://www.queenseaweedchips.store/",
    preview: "/images/projects/preview/queen-seaweed-chips.mp4",
    poster: "/images/projects/preview/queen-seaweed-chips.webp",
    tone: { bg: "#f4f1e2", ink: "#123222", accent: "#c9a227" },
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
    slug: "scottie-aquino",
    title: "Scottie Aquino",
    kind: "Engineer portfolio",
    summary: "A technical portfolio for a civil engineer.",
    description:
      "Portfolio for a registered civil engineer specializing in timber roof design, featuring an interactive roof framing viewer that switches between plan, 3D and truss views, plus a gallery of engineering work.",
    stack: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS"],
    live: "https://scottieaquino.vercel.app/",
    preview: "/images/projects/preview/scottie-aquino.mp4",
    poster: "/images/projects/preview/scottie-aquino.webp",
    tone: { bg: "#0c0c0d", ink: "#ece7dc", accent: "#c9a15a" },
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
