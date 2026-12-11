import { ContactForm } from "@/components/contact/ContactForm";
import { Arrow } from "@/components/site/Arrow";
import { PageHeader } from "@/components/ui/PageHeader";
import { CONTACTS, SITE } from "@/lib/constants";

/** Form plus direct contacts. The closing section of the home page and the /contact page. */
export function ContactSection({ asPage = false }: { asPage?: boolean }) {
  return (
    <section
      id={asPage ? undefined : "contact"}
      aria-label="Contact"
      className={`shell pb-[clamp(5rem,12vw,9rem)] ${asPage ? "pt-[calc(var(--header-h)+4rem)] lg:pt-[calc(var(--header-h)+6rem)]" : "border-t border-[color:var(--line)] pt-[clamp(5rem,12vw,10rem)]"}`}
    >
      <PageHeader
        as={asPage ? "h1" : "h2"}
        eyebrow="Contact"
        thin="Get in"
        bold="touch."
        description="Need a website for your business or startup, or a hand with an AI or Web3 product? Tell me what you're building and I'll get back to you as soon as possible."
      />

      <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-16 lg:mt-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-24">
        <div>
          <h3 className="text-[1.5rem] font-medium tracking-[-0.03em] text-bone">Send me a message</h3>
          <div className="mt-6">
            <ContactForm email={SITE.email} />
          </div>
        </div>

        <div>
          <h3 className="text-[1.5rem] font-medium tracking-[-0.03em] text-bone">Let&apos;s connect</h3>
          <p className="mt-3 max-w-[40ch] text-mist">
            Available for freelance web development, landing pages, business
            websites and modern web applications.
          </p>
          <ul className="mt-8 border-t border-[color:var(--line)]">
            {CONTACTS.map((c) => {
              const Icon = c.icon;
              const linked = c.href !== "#";
              const inner = (
                <>
                  <Icon aria-hidden className="h-4 w-4 shrink-0 text-mist transition-colors group-hover:text-ember" />
                  <span className="w-24 shrink-0 text-[0.9rem] text-mist">{c.label}</span>
                  <span className="min-w-0 flex-1 truncate text-bone">{c.value}</span>
                  {linked ? <Arrow className="h-3 w-3 shrink-0 text-mist transition-transform duration-500 group-hover:rotate-45 group-hover:text-bone" /> : null}
                </>
              );
              return (
                <li key={c.label} className="border-b border-[color:var(--line)]">
                  {linked ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 py-5"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-5">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
