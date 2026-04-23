import { LegalPage } from "@/components/legal-page";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="April 2026"
      sections={[
        {
          h: "Who we are",
          p: [
            "Luxton Solicitors is a limited liability partnership registered in England and Wales and regulated by the Solicitors Regulation Authority (SRA No. 642 189). We are the data controller for the personal information described in this policy.",
            "Our registered office is 12 Bedford Row, Holborn, London WC1R 4BU.",
          ],
        },
        {
          h: "Information we collect",
          p: [
            "We collect information you provide directly — your name, contact details, and information about your legal matter — as well as technical data such as IP address and browser information when you use our website.",
            "In the course of providing legal services we may also collect and process special category data where necessary and with your explicit consent, in accordance with UK GDPR.",
          ],
        },
        {
          h: "How we use your information",
          p: [
            "To provide legal advice and representation, to comply with our regulatory and anti-money-laundering obligations, and to communicate with you about your matter and (where you consent) about updates from the firm.",
            "We never sell your data. We only share it with third parties where necessary to provide our services (for example, counsel, experts, or HM Courts) or where required by law.",
          ],
        },
        {
          h: "Your rights",
          p: [
            "Under UK GDPR you have rights of access, rectification, erasure, restriction, portability and objection. To exercise any of these rights please contact enquiries@luxtonsolicitors.co.uk.",
            "You also have the right to lodge a complaint with the Information Commissioner's Office (ICO) at ico.org.uk.",
          ],
        },
        {
          h: "Cookies",
          p: [
            "Our website uses a small number of strictly necessary cookies to function. Where we use analytics or marketing cookies we will ask for your consent via our cookie banner before doing so.",
          ],
        },
        {
          h: "Retention",
          p: [
            "We retain client files for a minimum of seven years from the conclusion of your matter, in accordance with our professional obligations, and longer where required by law.",
          ],
        },
      ]}
    />
  );
}
