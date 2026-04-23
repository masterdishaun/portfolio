import type { Metadata } from "next";
import LegalShell from "@/components/legal-shell";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Pluto's commitment to an accessible web experience.",
};

export default function AccessibilityPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title={<>Accessibility <span className="display-italic">Statement</span></>}
      updated="1 January 2026"
    >
      <p>
        Pluto Agency, Inc. is committed to making <a href="https://pluto.agency">pluto.agency</a>{" "}
        accessible to the widest possible audience, including people who rely on assistive
        technologies. We design and build to WCAG 2.2 Level AA and continually test the site with
        real users.
      </p>

      <h2>What we&apos;ve done</h2>
      <ul>
        <li>Semantic HTML structure with clear landmarks and heading hierarchy.</li>
        <li>Colour contrast meets or exceeds WCAG 2.2 AA ratios (4.5:1 for body text, 3:1 for large text and UI).</li>
        <li>Full keyboard operability, visible focus states and a persistent &quot;Skip to main content&quot; link.</li>
        <li>Alternative text on meaningful imagery; decorative imagery marked as such.</li>
        <li>Forms with explicit labels, inline validation and clear error messaging.</li>
        <li>Respect for <code>prefers-reduced-motion</code> — we avoid motion that can trigger discomfort.</li>
      </ul>

      <h2>Known limitations</h2>
      <p>
        Some third-party embeds (for example, case-study video or external analytics) may not fully
        conform to WCAG 2.2 AA. Where that is the case, we provide equivalent text-based content or
        an accessible alternative on request.
      </p>

      <h2>Testing</h2>
      <p>
        We audit the site quarterly using axe-core, Lighthouse, and manual testing with NVDA,
        VoiceOver and keyboard-only navigation. Every production release is gated by an automated
        accessibility check.
      </p>

      <h2>Telling us about a barrier</h2>
      <p>
        If you run into an accessibility issue anywhere on our site, please let us know. We
        investigate every report and aim to respond with next steps inside two business days.
      </p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:accessibility@pluto.agency">accessibility@pluto.agency</a></li>
        <li><strong>Phone:</strong> +1 (415) 555-0140</li>
        <li><strong>Post:</strong> Accessibility Coordinator, Pluto Agency, Inc., 2040 Valencia Street, Studio 4, San Francisco, CA 94110</li>
      </ul>

      <h2>Formal complaints</h2>
      <p>
        If you&apos;re not satisfied with our response, you can contact the California Department of
        Rehabilitation or the U.S. Department of Justice Civil Rights Division under the Americans
        with Disabilities Act.
      </p>

      <h2>Ongoing commitment</h2>
      <p>
        Accessibility is a process, not a project. We&apos;ll keep improving this site — and any
        work we ship for clients — for everyone who uses it.
      </p>
    </LegalShell>
  );
}
