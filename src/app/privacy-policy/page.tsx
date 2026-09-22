export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
          Legal
        </p>

        <h1 className="mt-4 text-5xl font-bold">
          Privacy Policy
        </h1>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          Your privacy is important. This Privacy Policy explains how
          information is collected and used when you visit this website or use
          my freelance web development services.
        </p>

        <div className="mt-12 space-y-10">
          <section>
            <h2 className="text-2xl font-bold">
              1. Information Collected
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              I may collect information such as your name, email address,
              project details, and any information you voluntarily provide
              through contact forms or direct communication.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              2. How Information Is Used
            </h2>

            <ul className="mt-3 list-disc space-y-2 pl-6 text-zinc-400">
              <li>Respond to inquiries.</li>
              <li>Provide freelance services.</li>
              <li>Improve website experience.</li>
              <li>Communicate project updates.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              3. Data Protection
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              Reasonable security measures are taken to protect your personal
              information. However, no online transmission can be guaranteed as
              completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              4. Third-Party Services
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              This website may use third-party services such as hosting
              providers, analytics platforms, or external APIs.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              5. Contact
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              Questions about this Privacy Policy can be sent to:
            </p>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="font-semibold">
                princeroveev@gmail.com
              </p>
            </div>
          </section>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-sm text-zinc-500">
            Last Updated: June 2026
          </p>
        </div>
      </div>
    </main>
  );
}