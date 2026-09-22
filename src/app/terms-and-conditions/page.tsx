export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
          Legal
        </p>

        <h1 className="mt-4 text-5xl font-bold">
          Terms & Conditions
        </h1>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          These Terms and Conditions govern the use of my freelance web
          development and design services. By working with me, you agree to
          these terms.
        </p>

        <div className="mt-12 space-y-10">
          <section>
            <h2 className="text-2xl font-bold">
              1. Project Scope
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              All project requirements, features, and deliverables must be
              agreed upon before development begins. Additional requests
              outside the agreed scope may require additional fees.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              2. Payment Terms
            </h2>

            <ul className="mt-3 list-disc space-y-2 pl-6 text-zinc-400">
              <li>50% upfront payment is required before work starts.</li>
              <li>The remaining balance must be paid before final delivery.</li>
              <li>Payments made are non-refundable once development begins.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              3. Project Timeline
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              Delivery schedules depend on timely communication and the
              availability of project materials from the client.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              4. Client Responsibilities
            </h2>

            <ul className="mt-3 list-disc space-y-2 pl-6 text-zinc-400">
              <li>Provide all required content and assets.</li>
              <li>Provide branding materials and images.</li>
              <li>Review submitted work and provide feedback.</li>
              <li>Provide domain and hosting access if needed.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              5. Revisions
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              The project includes up to two rounds of revisions. Additional
              revisions may require extra charges.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              6. Third-Party Services
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              Websites may use third-party services such as hosting providers,
              payment gateways, analytics platforms, and external APIs. I am
              not responsible for issues caused by these services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              7. Ownership
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              Full ownership of the completed website will be transferred to
              the client after the final payment has been received.
            </p>

            <p className="mt-3 leading-8 text-zinc-400">
              I reserve the right to showcase completed projects in my
              portfolio unless otherwise agreed.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              8. Support
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              Free bug fixes are provided for 14 days after project delivery.
              New features and major updates are considered separate work.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              9. Cancellation
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              If a project is canceled after development has started, payments
              already made are non-refundable.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              10. Contact Information
            </h2>

            <p className="mt-3 leading-8 text-zinc-400">
              If you have any questions regarding these Terms and Conditions,
              you may contact me at:
            </p>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="font-semibold">
                Prince Villanueva
              </p>

              <p className="mt-2 text-zinc-400">
                Email: princeroveev@gmail.com
              </p>

              <p className="mt-1 text-zinc-400">
                Location: Manila, Philippines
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