import Link from "next/link";
import { LEGAL_LINKS, SITE } from "@/lib/constants";

/**
 * Desktop keeps legal links in the sidebar; on drawer-mode viewports they'd be
 * hidden behind the hamburger, so they surface here instead.
 */
export function MobileLegalFooter() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 lg:hidden">
      <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {LEGAL_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-zinc-500 transition-colors hover:text-white"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <p className="mt-4 text-center font-mono text-[0.6rem] uppercase tracking-[0.18em] text-zinc-600">
        {"©"} 2026 {SITE.wordmark}
      </p>
    </footer>
  );
}
