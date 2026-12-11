"use client";

/**
 * Same behaviour as before: composes the message into the visitor's mail
 * client, so no backend or API key is needed.
 */
export function ContactForm({ email }: { email: string }) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const firstName = String(data.get("firstName") ?? "");
    const lastName = String(data.get("lastName") ?? "");
    const from = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `\nName: ${firstName} ${lastName}\nEmail: ${from}\n\nMessage:\n${message}\n`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject || "Portfolio Inquiry")}&body=${encodeURIComponent(body)}`;
  }

  const field =
    "peer w-full border-0 border-b border-[color:var(--line-strong)] bg-transparent px-0 pb-3 pt-6 text-[1.1rem] text-bone outline-none transition-colors duration-300 placeholder:text-transparent focus:border-bone";
  const label =
    "pointer-events-none absolute left-0 top-6 origin-left text-[1.05rem] text-mist transition-all duration-300 peer-focus:top-0 peer-focus:text-[0.8rem] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[0.8rem]";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="relative">
          <input id="firstName" name="firstName" type="text" autoComplete="given-name" placeholder="First name" required className={field} />
          <label htmlFor="firstName" className={label}>First name</label>
        </div>
        <div className="relative">
          <input id="lastName" name="lastName" type="text" autoComplete="family-name" placeholder="Last name" required className={field} />
          <label htmlFor="lastName" className={label}>Last name</label>
        </div>
      </div>
      <div className="relative">
        <input id="email" name="email" type="email" autoComplete="email" placeholder="Email address" required className={field} />
        <label htmlFor="email" className={label}>Email address</label>
      </div>
      <div className="relative">
        <input id="subject" name="subject" type="text" placeholder="Subject" required className={field} />
        <label htmlFor="subject" className={label}>Subject</label>
      </div>
      <div className="relative">
        <textarea id="message" name="message" rows={5} placeholder="Tell me about your project" required className={`${field} resize-none`} />
        <label htmlFor="message" className={label}>Tell me about your project</label>
      </div>
      <button
        type="submit"
        className="brand-gradient group mt-4 inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-2 text-[0.95rem] font-medium text-[#120806] transition-transform duration-500 hover:-translate-y-0.5"
      >
        Send message
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#120806]/15 transition-transform duration-500 group-hover:rotate-45">
          <svg viewBox="0 0 12 12" fill="none" aria-hidden className="h-3 w-3"><path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </button>
      <p className="text-[0.85rem] text-mist">This opens your email app with the message filled in.</p>
    </form>
  );
}
