export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
          Legal
        </p>

        <h1 className="mt-4 text-5xl font-bold">
          Refund Policy
        </h1>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          This Refund Policy outlines the conditions regarding payments and
          refunds for freelance web development services.
        </p>

        <div className="mt-12 space-y-10">
          <section>
            <h2 className="text-2xl font-bold">
              1. Upfront Payments
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              An upfront payment is required before work begins. This payment
              secures your project schedule.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              2. Non-Refundable Work
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              Once development has started, payments already made are
              non-refundable because time and resources have been allocated to
              the project.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              3. Project Cancellation
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              If the client cancels the project during development, completed
              work and payments already received will not be refunded.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              4. Exceptional Cases
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              Refund requests may be reviewed individually if the project has
              not yet started.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              5. Contact
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              For refund-related questions, please contact:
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