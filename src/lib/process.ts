export type Step = {
  number: string;
  label: string;
  title: string;
  description: string;
  tags: string;
};

export const steps: Step[] = [
  {
    number: "01",
    label: "Discover",
    title: "Start with understanding.",
    description:
      "Before the design or code begins, I take time to understand what we're actually trying to build. I break the idea down into its core requirements, define the direction, and identify the technical pieces that will eventually need to work together.",
    tags: "Brief · Research · Goals · Requirements · Direction",
  },
  {
    number: "02",
    label: "Structure",
    title: "Turn the idea into a system.",
    description:
      "Once the direction is clear, I think about how the product should actually work. This is where ideas become user flows, page structures, features, data, and technical decisions such as databases, APIs, authentication, and integrations.",
    tags: "User Flows · Architecture · Database · APIs · Features",
  },
  {
    number: "03",
    label: "Design",
    title: "Shape the experience.",
    description:
      "I translate the structure into a visual direction that reflects the identity and purpose of the project. Layout, typography, spacing, hierarchy, motion, and interaction all work together to create an experience that feels deliberate.",
    tags: "UI · UX · Typography · Interaction · Visual System",
  },
  {
    number: "04",
    label: "Build",
    title: "Turn the concept into code.",
    description:
      "I build the interface and connect it to the systems underneath it, from frontend components and responsive layouts to databases, APIs, authentication, AI integrations, and blockchain functionality when required.",
    tags: "Next.js · React · TypeScript · Databases · APIs",
  },
  {
    number: "05",
    label: "Test",
    title: "Break it before the users do.",
    description:
      "Once the core product is working, I go through the experience from the perspective of a real user, looking for broken interactions, unexpected behavior, layout issues, performance problems, and anything that feels unfinished.",
    tags: "Testing · Debugging · Responsive QA · Performance",
  },
  {
    number: "06",
    label: "Refine",
    title: "Sweat the details.",
    description:
      "The first working version is not necessarily the finished version. I refine interactions, spacing, typography, responsiveness, performance, copy, and visual consistency while addressing feedback from testing and review.",
    tags: "Iteration · Feedback · Polish · Optimization",
  },
  {
    number: "07",
    label: "Ship",
    title: "Make it real.",
    description:
      "When everything is ready, the product moves from development into the real world. I handle the final preparation for deployment, connect the necessary services, and configure the production environment.",
    tags: "Deploy · Launch · Monitor · Iterate",
  },
];
