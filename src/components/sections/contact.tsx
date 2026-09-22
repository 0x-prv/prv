"use client";

import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const contacts = [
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
];

export function Contact() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    const body = `
Name: ${firstName} ${lastName}
Email: ${email}

Message:
${message}
    `;

    window.location.href = `mailto:princeroveev@gmail.com?subject=${encodeURIComponent(
      subject || "Portfolio Inquiry"
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--page-accent)] sm:text-sm">
            Contact
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Get In Touch
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            Need a website for your business or startup? Let&apos;s build
            something modern and professional together.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-9">
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Send me a message
            </h3>

            <p className="mt-2 text-sm text-zinc-400 sm:text-base">
              Fill out the form below and I&apos;ll get back to you as soon as
              possible.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  name="firstName"
                  type="text"
                  placeholder="First name"
                  required
                  className="rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-white outline-none transition-colors duration-200 placeholder:text-zinc-500 focus:border-[var(--page-accent)]/60 focus:bg-black/30"
                />

                <input
                  name="lastName"
                  type="text"
                  placeholder="Last name"
                  required
                  className="rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-white outline-none transition-colors duration-200 placeholder:text-zinc-500 focus:border-[var(--page-accent)]/60 focus:bg-black/30"
                />
              </div>

              <input
                name="email"
                type="email"
                placeholder="Email address"
                required
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-white outline-none transition-colors duration-200 placeholder:text-zinc-500 focus:border-[var(--page-accent)]/60 focus:bg-black/30"
              />

              <input
                name="subject"
                type="text"
                placeholder="Subject"
                required
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-white outline-none transition-colors duration-200 placeholder:text-zinc-500 focus:border-[var(--page-accent)]/60 focus:bg-black/30"
              />

              <textarea
                name="message"
                rows={6}
                placeholder="Tell me about your project..."
                required
                className="w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-white outline-none transition-colors duration-200 placeholder:text-zinc-500 focus:border-[var(--page-accent)]/60 focus:bg-black/30"
              />

              <button
                type="submit"
                className="w-full rounded-xl py-4 font-semibold text-black shadow-lg transition-transform duration-300 hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--page-accent)",
                  boxShadow: "0 12px 32px -8px var(--page-accent)",
                }}
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-9">
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Let&apos;s Connect
            </h3>

            <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base">
              I&apos;m available for freelance web development projects,
              landing pages, business websites, and modern web applications.
            </p>

            <div className="mt-8 space-y-3.5">
              {contacts.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href === "#" ? undefined : "_blank"}
                    rel={item.href === "#" ? undefined : "noopener noreferrer"}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 p-5 transition-all duration-300 hover:border-[var(--page-accent)]/40 hover:bg-white/[0.04]"
                  >
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300"
                      style={{
                        backgroundColor:
                          "color-mix(in oklab, var(--page-accent) 16%, transparent)",
                        color: "var(--page-accent)",
                      }}
                    >
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wide text-zinc-500">
                        {item.label}
                      </p>
                      <p className="truncate font-semibold text-white">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}