import { Anton } from "next/font/google";
import Link from "next/link";

const display = Anton({ subsets: ["latin"], weight: "400" });

const metal =
  "bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent";

const legalLinks = [
  {
    label: "Terms & Conditions",
    href: "/terms-and-conditions",
  },
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Refund Policy",
    href: "/refund-policy",
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-4 py-16 sm:px-6">
      {/* subtle top gradient line instead of flat border */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      {/* ambient glow, consistent sa ibang sections */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-[min(50vw,360px)] w-[min(50vw,360px)] -translate-x-1/2 translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "color-mix(in oklab, var(--page-accent, #7c3aed) 8%, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-8 text-center">
          {/* wordmark */}
          <p
            className={`${display.className} ${metal} text-2xl uppercase leading-none tracking-[-0.01em]`}
          >
            PRV Web Design
          </p>

          {/* nav links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* divider */}
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* bottom row: copyright + signature badge */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-0 w-full">
            <p className="text-xs text-zinc-500">
              © 2026 PRV Web Design. All rights reserved.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  background: "var(--page-accent, #7c3aed)",
                }}
              />
              <p className="text-xs font-medium text-zinc-300">
                Designed & Built by <span className="text-white">PRV</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}