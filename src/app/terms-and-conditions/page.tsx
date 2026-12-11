import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms and conditions",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      title="Terms &"
      bold="Conditions"
      updated="June 2026"
      intro="These Terms and Conditions govern the use of my freelance web development and design services. By working with me, you agree to these terms."
    >
      <LegalSection n={1} title="Project Scope">
        <p>
          All project requirements, features, and deliverables must be agreed
          upon before development begins. Additional requests outside the
          agreed scope may require additional fees.
        </p>
      </LegalSection>

      <LegalSection n={2} title="Payment Terms">
        <ul>
          <li>50% upfront payment is required before work starts.</li>
          <li>The remaining balance must be paid before final delivery.</li>
          <li>Payments made are non-refundable once development begins.</li>
        </ul>
      </LegalSection>

      <LegalSection n={3} title="Project Timeline">
        <p>
          Delivery schedules depend on timely communication and the
          availability of project materials from the client.
        </p>
      </LegalSection>

      <LegalSection n={4} title="Client Responsibilities">
        <ul>
          <li>Provide all required content and assets.</li>
          <li>Provide branding materials and images.</li>
          <li>Review submitted work and provide feedback.</li>
          <li>Provide domain and hosting access if needed.</li>
        </ul>
      </LegalSection>

      <LegalSection n={5} title="Revisions">
        <p>
          The project includes up to two rounds of revisions. Additional
          revisions may require extra charges.
        </p>
      </LegalSection>

      <LegalSection n={6} title="Third-Party Services">
        <p>
          Websites may use third-party services such as hosting providers,
          payment gateways, analytics platforms, and external APIs. I am not
          responsible for issues caused by these services.
        </p>
      </LegalSection>

      <LegalSection n={7} title="Ownership">
        <p>
          Full ownership of the completed website will be transferred to the
          client after the final payment has been received.
        </p>
        <p>
          I reserve the right to showcase completed projects in my portfolio
          unless otherwise agreed.
        </p>
      </LegalSection>

      <LegalSection n={8} title="Support">
        <p>
          Free bug fixes are provided for 14 days after project delivery. New
          features and major updates are considered separate work.
        </p>
      </LegalSection>

      <LegalSection n={9} title="Cancellation">
        <p>
          If a project is canceled after development has started, payments
          already made are non-refundable.
        </p>
      </LegalSection>

      <LegalSection n={10} title="Contact Information">
        <p>
          If you have any questions regarding these Terms and Conditions, you
          may contact me at:
        </p>
        <p className="pt-1 text-white">Prince Villanueva</p>
        <p>
          Email{": "}
          <a
            href="mailto:princeroveev@gmail.com"
            className="font-mono text-sm tracking-tight"
          >
            princeroveev@gmail.com
          </a>
        </p>
        <p>Location: Manila, Philippines</p>
      </LegalSection>
    </LegalPage>
  );
}
