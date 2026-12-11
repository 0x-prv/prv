import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Prince Rovee Villanueva about a website, web app, AI or Web3 project.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactSection asPage />;
}
