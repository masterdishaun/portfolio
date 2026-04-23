import { LegalPage } from "@/components/legal-page";

export const metadata = { title: "Terms of Business" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Business"
      updated="April 2026"
      sections={[
        {
          h: "Our agreement with you",
          p: [
            "These terms apply to every matter we handle for you, alongside the engagement letter we issue at the outset of each instruction. In the event of any conflict, the engagement letter takes precedence.",
          ],
        },
        {
          h: "Our fees",
          p: [
            "We agree fees with you in writing before work begins. Where an hourly rate applies, time is recorded in six-minute units. Where a fixed fee applies, the scope and any exclusions will be clearly set out in your engagement letter.",
            "Disbursements — expenses paid to third parties on your behalf — are billed at cost plus VAT where applicable.",
          ],
        },
        {
          h: "Regulation",
          p: [
            "Luxton Solicitors LLP is authorised and regulated by the Solicitors Regulation Authority (SRA No. 642 189). The SRA Standards and Regulations apply to all work we undertake and can be viewed at sra.org.uk.",
          ],
        },
        {
          h: "Complaints",
          p: [
            "We aim to provide an exceptional service. If something has fallen short, please raise it with your supervising partner, or write to the Managing Partner at the address shown on your engagement letter.",
            "If we cannot resolve a concern to your satisfaction you may refer the matter to the Legal Ombudsman, normally within six months of our final response.",
          ],
        },
        {
          h: "Limitation of liability",
          p: [
            "Our aggregate liability for any claim arising out of or in connection with a matter is limited as set out in your engagement letter, typically to the level of our professional indemnity cover. We do not exclude liability for fraud or for death or personal injury caused by negligence.",
          ],
        },
        {
          h: "Governing law",
          p: [
            "These terms and any engagement are governed by the law of England and Wales, and the courts of England and Wales have exclusive jurisdiction in respect of any dispute.",
          ],
        },
      ]}
    />
  );
}
