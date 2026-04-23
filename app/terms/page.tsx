import type { Metadata } from "next";
import LegalShell from "@/components/legal-shell";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that govern your use of Pluto's website and services.",
};

export default function TermsPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title={<>Terms &amp; <span className="display-italic">Conditions</span></>}
      updated="1 January 2026"
    >
      <p>
        These terms govern your access to and use of the pluto.agency website. Engagements with
        Pluto are separately governed by a signed Master Services Agreement and Statement of Work.
      </p>

      <h2>1. Acceptance</h2>
      <p>
        By accessing or using this website, you agree to these terms and to our{" "}
        <a href="/privacy">Privacy Policy</a>. If you don&apos;t agree, please don&apos;t use the
        site.
      </p>

      <h2>2. Who we are</h2>
      <p>
        Pluto Agency, Inc. is a Delaware C-corp with its studio at 2040 Valencia Street, Studio 4,
        San Francisco, CA 94110. References to &quot;Pluto,&quot; &quot;we,&quot; and &quot;our&quot;
        mean Pluto Agency, Inc.
      </p>

      <h2>3. Intellectual property</h2>
      <p>
        The Pluto name, logo, written content, photography, and the underlying code of this site
        are the property of Pluto or its licensors and are protected by copyright and trademark
        law. Case-study imagery and client marks are used with permission of the respective owners.
        You may share short excerpts for non-commercial commentary with attribution.
      </p>

      <h2>4. Acceptable use</h2>
      <ul>
        <li>Do not attempt to disrupt, reverse engineer or probe the site.</li>
        <li>Do not scrape or systematically harvest content without written consent.</li>
        <li>Do not impersonate Pluto, its team or its clients.</li>
      </ul>

      <h2>5. Enquiries</h2>
      <p>
        Completing the enquiry form does not create a client relationship. Pluto is only engaged
        once both parties have executed an MSA and an SOW.
      </p>

      <h2>6. Third-party links</h2>
      <p>
        The site may link to third-party resources. We don&apos;t control those sites and aren&apos;t
        responsible for their content or practices.
      </p>

      <h2>7. Disclaimers</h2>
      <p>
        This site is provided &quot;as is.&quot; To the fullest extent permitted by law, Pluto
        disclaims all warranties, express or implied, including fitness for a particular purpose,
        non-infringement and uninterrupted availability.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, Pluto will not be liable for any indirect,
        incidental, consequential, special or punitive damages arising out of your use of the site.
        Direct liability for use of the site is limited to USD 100.
      </p>

      <h2>9. Governing law</h2>
      <p>
        These terms are governed by the laws of the State of California, without regard to its
        conflict of laws rules. Any dispute will be resolved in the state or federal courts of San
        Francisco County, California.
      </p>

      <h2>10. Changes</h2>
      <p>
        We may update these terms. Continued use of the site after changes become effective means
        you accept the revised terms.
      </p>

      <h2>11. Contact</h2>
      <p>
        Questions about these terms? Email{" "}
        <a href="mailto:legal@pluto.agency">legal@pluto.agency</a>.
      </p>
    </LegalShell>
  );
}
