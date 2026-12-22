import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Newsreader } from "next/font/google";
import { Cursor } from "@/components/site/Cursor";
import { Footer } from "@/components/site/Footer";
import { FooterGate } from "@/components/site/FooterGate";
import { SideNav } from "@/components/site/SideNav";
import { CONTACTS, SITE } from "@/lib/constants";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["300", "400"],
  variable: "--font-newsreader",
  display: "swap",
});

const description =
  "Prince Rovee Villanueva is an AI full stack engineer in Manila building websites, web apps, AI workflows and blockchain systems, from interface to backend to chain.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.fullName} | ${SITE.role} · Web3 · AI · Blockchain`,
    template: `%s | ${SITE.fullName}`,
  },
  description,
  keywords: [
    "Prince Rovee Villanueva",
    "AI full stack engineer",
    "Web3 developer",
    "blockchain developer",
    "Next.js developer",
    "Three.js",
    "Philippines",
  ],
  authors: [{ name: SITE.fullName, url: SITE.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.fullName,
    title: `${SITE.fullName} | ${SITE.role}`,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${SITE.fullName} | ${SITE.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.fullName} | ${SITE.role}`,
    description,
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.fullName,
  jobTitle: SITE.role,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Manila", addressCountry: "PH" },
  knowsAbout: ["Full stack development", "Artificial intelligence", "Web3", "Blockchain", "Next.js", "Three.js"],
  sameAs: CONTACTS.filter((c) => c.href.startsWith("http")).map((c) => c.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${newsreader.variable} antialiased`}
      style={
        {
          "--accent-from": SITE.accentFrom,
          "--accent-to": SITE.accentTo,
          "--page-accent": SITE.accentFrom,
        } as React.CSSProperties
      }
    >
      <body className="grain min-h-full overflow-x-clip font-sans">
        {/* Apply the remembered sidebar state, and skip the home intro on a repeat visit, before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("prv-rail")==="collapsed")document.documentElement.dataset.rail="collapsed"}catch(e){}try{if(sessionStorage.getItem("prv-intro"))document.documentElement.dataset.intro="seen"}catch(e){}`,
          }}
        />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-bone px-4 py-2 text-sm text-[#08080a] focus:translate-y-0"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SideNav />
        <div className="pl-[var(--rail-mini)] transition-[padding] duration-500 ease-[var(--ease-out-expo)] lg:pl-[var(--rail-w)]">
          <main id="main" className="relative min-h-screen">
            {children}
          </main>
          <FooterGate>
            <Footer />
          </FooterGate>
        </div>
        <Cursor />
      </body>
    </html>
  );
}
