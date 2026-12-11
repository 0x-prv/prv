export type Service = {
  number: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    number: "01",
    title: "Web Development",
    tagline: "Websites that feel like products.",
    description:
      "I build modern websites and web applications with a focus on strong visual identity, responsive experiences, and purposeful interaction. Every build is designed around the brand, audience, and goal rather than a generic template, from marketing sites and portfolios to complex, data-driven dashboards.",
    highlights: [
      "Custom, responsive UI built from scratch",
      "SEO-friendly, fast-loading pages",
      "Animations and micro-interactions that feel intentional",
      "Ongoing support after launch",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    number: "02",
    title: "UI / UX & Interaction",
    tagline: "Design that guides, not just decorates.",
    description:
      "Before a single line of code is written, I think through how a product should feel to use. I design layouts, flows, and interactions that make a product intuitive, reduce friction, and give every screen a clear purpose and identity.",
    highlights: [
      "Wireframes and user flow mapping",
      "Visual design systems and component libraries",
      "Motion and micro-interaction design",
      "Accessibility and usability considerations",
    ],
    stack: ["Figma", "Design systems", "Prototyping", "Motion design"],
  },
  {
    number: "03",
    title: "Full-Stack Systems",
    tagline: "The interface is only the beginning.",
    description:
      "Behind every good product is a system that keeps everything connected. I build the backend layer that brings together databases, APIs, authentication, payments, and application logic into a single working product that can grow with real users.",
    highlights: [
      "Database design and API architecture",
      "User authentication and access control",
      "Payment and third-party integrations",
      "Scalable, maintainable backend logic",
    ],
    stack: ["PostgreSQL", "Supabase", "REST APIs", "Authentication", "Node.js"],
  },
  {
    number: "04",
    title: "AI & Automation",
    tagline: "Turning ideas into intelligent workflows.",
    description:
      "AI becomes useful when it solves a real problem. I integrate AI into products and workflows to automate repetitive tasks, process information, generate content, and create more capable user experiences that save time and reduce manual work.",
    highlights: [
      "AI chatbots and support agents",
      "Content and document automation pipelines",
      "Custom AI agents connected to your tools",
      "API integrations with LLM providers",
    ],
    stack: ["LLMs", "AI APIs", "Automation", "AI agents", "MCP"],
  },
  {
    number: "05",
    title: "Web3 & Blockchain",
    tagline: "Building for an on-chain world.",
    description:
      "I create Web3 applications that connect familiar digital experiences with blockchain infrastructure. From wallet interactions to smart-contract-powered products, I focus on making on-chain functionality feel simple and intuitive for everyday users.",
    highlights: [
      "Wallet connection and on-chain transactions",
      "NFT platforms and token-based products",
      "Smart contract integration",
      "Solana and EVM-based applications",
    ],
    stack: ["Solidity", "EVM", "Solana", "Wagmi", "Viem"],
  },
  {
    number: "06",
    title: "Deployment & Optimization",
    tagline: "Getting it live, and keeping it fast.",
    description:
      "A finished product still needs a stable home and a reason to keep performing well. I handle deployment, hosting configuration, and performance tuning so the product loads fast, stays reliable, and is ready to scale as usage grows.",
    highlights: [
      "Production deployment and hosting setup",
      "Performance and load-time optimization",
      "Monitoring and error tracking",
      "Post-launch maintenance and iteration",
    ],
    stack: ["Vercel", "CI/CD", "Performance", "Monitoring"],
  },
];
