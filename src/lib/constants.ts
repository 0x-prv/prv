import type { ComponentType } from "react";
import {
  Briefcase,
  FileText,
  FolderKanban,
  Home,
  Mail,
  User,
  Workflow,
} from "lucide-react";
import { FaFacebook, FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

/**
 * Single source of truth for site identity, navigation, socials and legal
 * links. Imported by the sidebar (client) and the contact section so the two
 * can never drift apart.
 */

export const SITE = {
  name: "Prince Villanueva",
  fullName: "Prince Rovee Villanueva",
  subtitle: "Web Designer & Developer",
  role: "AI Full Stack Engineer",
  focus: ["Web3", "AI", "Blockchain Systems"],
  email: "princeroveev@gmail.com",
  location: "Manila, Philippines",
  url: "https://www.princeroveevillanueva.site",
  wordmark: "PRV Web Design",
  /** 1024px WebP derivative of aboutme.png (55KB vs 1.5MB original). */
  avatar: "/images/profile/aboutme-hero-1024.webp",
  resume: "/PRV_Resume.pdf",
  githubUsername: "0x-prv",
  accentFrom: "#ff6a3d",
  accentTo: "#ff3d7f",
} as const;

/** Every contact method, including non-link entries. Used by the contact page. */
export const CONTACTS = [
  {
    label: "Email",
    value: "princeroveev@gmail.com",
    href: "mailto:princeroveev@gmail.com",
    icon: MdEmail,
  },
  {
    label: "GitHub",
    value: "github.com/0x-prv",
    href: "https://github.com/0x-prv",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/prince-villanueva",
    href: "https://linkedin.com/in/prince-villanueva",
    icon: FaLinkedin,
  },
  {
    label: "Facebook",
    value: "facebook.com/princerovee",
    href: "https://facebook.com/princerovee",
    icon: FaFacebook,
  },
  {
    label: "Location",
    value: "Manila, Philippines",
    href: "#",
    icon: FaMapMarkerAlt,
  },
] as const;

/** Real, linkable profiles only - drives the sidebar social pill. */
export const SOCIALS = CONTACTS.filter((c) => c.href !== "#");

export type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  /** Renders a count pill; "projects" resolves at render time. */
  badge?: "projects";
  external?: boolean;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Menu",
    items: [
      { label: "Home", href: "/", icon: Home },
      { label: "Projects", href: "/projects", icon: FolderKanban, badge: "projects" },
      { label: "Services", href: "/services", icon: Briefcase },
      { label: "About", href: "/about", icon: User },
    ],
  },
  {
    label: "Discover",
    items: [
      { label: "Process", href: "/process", icon: Workflow },
      { label: "Resume", href: SITE.resume, icon: FileText, external: true },
    ],
  },
  {
    label: "General",
    items: [{ label: "Contact", href: "/contact", icon: Mail }],
  },
];

export const LEGAL_LINKS = [
  { label: "Terms", href: "/terms-and-conditions" },
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Refund policy", href: "/refund-policy" },
] as const;

/** The site's pages, in sidebar order. The home page is one screen that links to each. */
export const PAGE_NAV = [
  { id: "home", label: "Home", href: "/" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "services", label: "Services", href: "/services" },
  { id: "process", label: "Process", href: "/process" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
] as const;

/** Same order as links, for places that need plain hrefs (the footer). */
export const PRIMARY_NAV = PAGE_NAV.filter((s) => s.id !== "home").map((s) => ({
  label: s.label,
  href: s.href,
}));
