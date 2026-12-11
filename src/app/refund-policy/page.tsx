import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Refund policy",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund"
      bold="Policy"
      updated="June 2026"
      intro="This Refund Policy outlines the conditions regarding payments and refunds for freelance web development services."
    >
      <LegalSection n={1} title="Upfront Payments">
        <p>
          An upfront payment is required before work begins. This payment
          secures your project schedule.
        </p>
      </LegalSection>

      <LegalSection n={2} title="Non-Refundable Work">
        <p>
          Once development has started, payments already made are
          non-refundable because time and resources have been allocated to the
          project.
        </p>
      </LegalSection>

      <LegalSection n={3} title="Project Cancellation">
        <p>
          If the client cancels the project during development, completed work
          and payments already received will not be refunded.
        </p>
      </LegalSection>

      <LegalSection n={4} title="Exceptional Cases">
        <p>
          Refund requests may be reviewed individually if the project has not
          yet started.
        </p>
      </LegalSection>

      <LegalSection n={5} title="Contact">
        <p>For refund-related questions, please contact:</p>
        <p className="pt-1">
          <a
            href="mailto:princeroveev@gmail.com"
            className="font-mono text-sm tracking-tight"
          >
            princeroveev@gmail.com
          </a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
