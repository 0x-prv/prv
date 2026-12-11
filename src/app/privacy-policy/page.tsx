import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy"
      bold="Policy"
      updated="June 2026"
      intro="Your privacy is important. This Privacy Policy explains how information is collected and used when you visit this website or use my freelance web development services."
    >
      <LegalSection n={1} title="Information Collected">
        <p>
          I may collect information such as your name, email address, project
          details, and any information you voluntarily provide through contact
          forms or direct communication.
        </p>
      </LegalSection>

      <LegalSection n={2} title="How Information Is Used">
        <ul>
          <li>Respond to inquiries.</li>
          <li>Provide freelance services.</li>
          <li>Improve website experience.</li>
          <li>Communicate project updates.</li>
        </ul>
      </LegalSection>

      <LegalSection n={3} title="Data Protection">
        <p>
          Reasonable security measures are taken to protect your personal
          information. However, no online transmission can be guaranteed as
          completely secure.
        </p>
      </LegalSection>

      <LegalSection n={4} title="Third-Party Services">
        <p>
          This website may use third-party services such as hosting providers,
          analytics platforms, or external APIs.
        </p>
      </LegalSection>

      <LegalSection n={5} title="Contact">
        <p>Questions about this Privacy Policy can be sent to:</p>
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
