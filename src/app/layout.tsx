import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { FilmGrainBackdrop } from "@/components/hero3d/FilmGrainBackdrop";
import { MobileLegalFooter } from "@/components/layout/MobileLegalFooter";
import { Sidebar } from "@/components/layout/Sidebar";
import { SITE } from "@/lib/constants";
import { projects } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRV Web Design | Freelance Web Designer & AI Engineer",
  description:
    "Modern websites, responsive UI/UX, and AI-ready web development for businesses, startups, and personal brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full scroll-smooth antialiased`}
      style={
        {
          "--sidebar-w": "302px",
          "--accent-from": SITE.accentFrom,
          "--accent-to": SITE.accentTo,
          "--page-accent": SITE.accentFrom,
        } as React.CSSProperties
      }
    >
      <body className="min-h-full overflow-x-hidden bg-[#0b0a0c] font-sans text-white">
        <FilmGrainBackdrop />
        <Sidebar projectCount={projects.length} />
        <div className="relative z-10 transition-[padding] duration-300 ease-out lg:pl-[var(--sidebar-w)]">
          <main className="min-h-screen">{children}</main>
          <MobileLegalFooter />
        </div>
      </body>
    </html>
  );
}
