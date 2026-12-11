import Link from "next/link";
import { LEGAL_LINKS, PRIMARY_NAV, SITE, SOCIALS } from "@/lib/constants";
import { LocalTime } from "./LocalTime";

/** The index of the site, socials, legal and local time. */
export function Footer() {
  const elsewhere = SOCIALS.filter((s) => s.label !== "Email");

  return (
    <footer className="relative overflow-hidden border-t border-[color:var(--line)] bg-[#08080a]">
      {/* Ember horizon: the one warm light source of the page. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full opacity-40"
        style={{
          background:
            "radial-gradient(60% 70% at 50% 120%, rgb(255 106 61 / 0.35), rgb(255 61 127 / 0.12) 45%, transparent 75%)",
        }}
      />

      <div className="shell relative">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <FooterCol title="Site">
            <li><Link className="link-draw" href="/">Home</Link></li>
            {PRIMARY_NAV.map((n) => (
              <li key={n.href}>
                <Link className="link-draw" href={n.href}>{n.label}</Link>
              </li>
            ))}
          </FooterCol>
          <FooterCol title="Elsewhere">
            {elsewhere.map((s) => (
              <li key={s.label}>
                <a className="link-draw" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a className="link-draw" href={SITE.resume} target="_blank" rel="noopener noreferrer">
                Résumé (PDF)
              </a>
            </li>
          </FooterCol>
          <FooterCol title="Legal">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link className="link-draw" href={l.href}>{l.label}</Link>
              </li>
            ))}
          </FooterCol>
          <div>
            <p className="text-[0.8rem] text-mist">Based in</p>
            <p className="mt-3 text-bone">{SITE.location}</p>
            <p className="mt-1 text-[0.9rem] text-mist">
              <LocalTime /> local time
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[color:var(--line)] py-6 text-[0.8rem] text-mist sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.fullName}</p>
          <p>{SITE.role} · Designed and built by hand</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[0.8rem] text-mist">{title}</p>
      <ul className="mt-3 space-y-2 text-bone">{children}</ul>
    </div>
  );
}
