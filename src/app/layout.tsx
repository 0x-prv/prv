import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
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
    >
      <body className="min-h-full overflow-x-hidden bg-[#0c0c10] text-white">{children}</body>
    </html>
  );
}
