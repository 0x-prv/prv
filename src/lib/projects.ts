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

/**
 * Everything else on github.com/0x-prv that is a real project, split by
 * whether it is deployed. "live" means the address loaded when last checked
 * (Dec 22, 2026). Test repos, duplicate copies, my own portfolio sites,
 * personal projects and Web3 projects are left out.
 */
export type MoreProject = {
  title: string;
  kind: string;
  summary: string;
  stack: string[];
  status: "live" | "building";
  role?: string;
  live?: string;
  repo?: string;
};

export const moreProjects: MoreProject[] = [
  {
    title: "Tapbayan Cards",
    kind: "NFC digital business card",
    role: "CEO",
    summary:
      "A physical NFC card linked to an editable profile with contact details, social links, portfolio and a custom call to action, plus card activation and an admin inventory.",
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "D1", "R2"],
    status: "live",
    live: "https://tapbayan-cards.tapbayan.workers.dev/",
    repo: "https://github.com/0x-prv/tapbayancards",
  },
  {
    title: "Tapbayan",
    kind: "NFC products for businesses",
    role: "CEO",
    summary:
      "The company site for Tapbayan's NFC products, like tabletop displays that take customers to a business's reviews, menu or socials with one tap.",
    stack: ["TypeScript", "Vercel"],
    status: "live",
    live: "https://tapbayan.vercel.app/",
    repo: "https://github.com/0x-prv/tapbayan",
  },
  {
    title: "Chinese General Hospital",
    kind: "Patient requirements site",
    summary:
      "Replaces paper requirement slips with a mobile-first checklist patients open from a QR code, in Tagalog and English.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "live",
    live: "https://cgh-requirements.vercel.app/",
    repo: "https://github.com/0x-prv/cgh-requirements",
  },
  {
    title: "Kraricia & Bimbo",
    kind: "Wedding invitation",
    summary: "An animated wedding invitation with personalized guest links, venue, RSVP and dress code.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "live",
    live: "https://kraricia-bimbo-wedding.vercel.app/",
    repo: "https://github.com/0x-prv/kraricia-bimbo-wedding",
  },
  {
    title: "Clothing Web",
    kind: "Clothing e-commerce platform",
    summary:
      "A reusable clothing store with a 3D boutique hero, COD, GCash and Maya checkout, customer accounts and an admin dashboard for owners.",
    stack: ["Next.js", "TypeScript", "Supabase", "Three.js"],
    status: "building",
    repo: "https://github.com/0x-prv/clothing-web",
  },
  {
    title: "Pet Grooming System",
    kind: "Booking and shop management",
    summary: "Customer booking calendar, appointments, a status board, billing and reports for a pet grooming shop.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    status: "building",
    repo: "https://github.com/0x-prv/pet-grooming-system",
  },
  {
    title: "Vape Shop",
    kind: "Online store and inventory",
    summary: "A customer shop with an admin inventory for products, variants, orders, costs and announcements.",
    stack: ["HTML", "CSS", "JavaScript", "Supabase"],
    status: "building",
    repo: "https://github.com/0x-prv/Vapeshop",
  },
];

/** Every project on the site, for counts. */
export const projectCount = projects.length + moreProjects.length;
export const liveCount = projects.length + moreProjects.filter((p) => p.status === "live").length;
