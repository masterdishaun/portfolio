import type { Metadata } from "next";
import LegalShell from "@/components/legal-shell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Pluto Agency, Inc. collects, uses and protects your information.",
};

export default function PrivacyPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title={<>Privacy <span className="display-italic">Policy</span></>}
      updated="1 January 2026"
    >
      <p>
        Pluto Agency, Inc. (&quot;<strong>Pluto</strong>,&quot; &quot;we,&quot; &quot;our,&quot; or
        &quot;us&quot;) respects your privacy. This policy explains what we collect when you visit
        <a href="https://pluto.agency"> pluto.agency</a> or engage us as a client, how we use it, and
        the choices you have.
      </p>

      <h2>1. Who we are</h2>
      <p>
        Pluto Agency, Inc. is a Delaware C-corp headquartered at 2040 Valencia Street, Studio 4,
        San Francisco, CA 94110. For any privacy-related request, email{" "}
        <a href="mailto:privacy@pluto.agency">privacy@pluto.agency</a>.
      </p>

      <h2>2. Information we collect</h2>
      <ul>
        <li><strong>Enquiry data</strong> — your name, email, company, role, budget range and message when you complete our contact form.</li>
        <li><strong>Client data</strong> — information you share with us under a signed engagement (business data, creative assets, measurement access).</li>
        <li><strong>Technical data</strong> — IP address, device/browser type, referrer, and page analytics gathered via first-party tools.</li>
        <li><strong>Cookies</strong> — essential cookies for the site to function and, with your consent, analytics cookies.</li>
      </ul>

      <h2>3. How we use your information</h2>
      <ul>
        <li>To respond to enquiries and provide the services you engage us for.</li>
        <li>To improve our website, content and client experience.</li>
        <li>To meet legal, tax and contractual obligations.</li>
        <li>To send operational emails. We do not send unsolicited marketing email.</li>
      </ul>

      <h2>4. Legal basis (GDPR / UK GDPR)</h2>
      <p>
        Where applicable, we process personal data on the basis of (a) your consent, (b) performance
        of a contract with you, (c) compliance with a legal obligation, or (d) our legitimate
        interests in operating a transparent professional services business.
      </p>

      <h2>5. Sharing</h2>
      <p>
        We do not sell personal data. We share data only with vetted subprocessors that help us
        operate (hosting, analytics, email, CRM, payments) and with professional advisors. Current
        subprocessors are listed at <a href="mailto:privacy@pluto.agency">privacy@pluto.agency</a> on
        request.
      </p>

      <h2>6. Retention</h2>
      <p>
        Enquiry data is retained for 24 months unless you become a client, in which case it is kept
        for the duration of the engagement plus seven years for tax and legal reasons.
      </p>

      <h2>7. Your rights</h2>
      <ul>
        <li>Access, correct, export, or delete your personal data.</li>
        <li>Withdraw consent at any time where processing is based on consent.</li>
        <li>Object to processing based on our legitimate interests.</li>
        <li>Lodge a complaint with your data protection authority.</li>
      </ul>
      <p>
        To exercise any right, email <a href="mailto:privacy@pluto.agency">privacy@pluto.agency</a>.
        We respond within 30 days.
      </p>

      <h2>8. California residents (CCPA / CPRA)</h2>
      <p>
        California residents may request disclosure and deletion of their personal information and
        may opt out of any &quot;sale&quot; or &quot;sharing&quot; of personal information. Pluto
        does not sell personal information.
      </p>

      <h2>9. Security</h2>
      <p>
        We use industry-standard safeguards — encryption in transit, least-privilege access, vendor
        review and an incident-response plan. No system is perfectly secure, and we commit to
        transparent communication in the unlikely event of an incident.
      </p>

      <h2>10. Changes</h2>
      <p>
        We will update this policy when our practices change. Material changes will be signalled on
        this page and, where appropriate, by email to active clients.
      </p>
    </LegalShell>
  );
}
