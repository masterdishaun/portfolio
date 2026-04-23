import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import ContactForm from "@/components/contact-form";
import Reveal from "@/components/reveal";
import { site } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Pluto about the number you want to move. We reply to every qualified enquiry inside one business day.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Start a project"
        title={
          <>
            Tell us about<br />
            the <span className="display-italic">number</span>.
          </>
        }
        lede="Every engagement begins with a two-week diagnostic. Share a little context below and we'll respond inside one business day — with a short, honest view on whether Pluto is the right studio for the work."
      />

      <section className="section">
        <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal delay={2} className="lg:col-span-4 lg:col-start-9 space-y-10">
            <div>
              <p className="eyebrow">Studio</p>
              <address className="not-italic mt-4 text-[17px] leading-relaxed">
                {site.address.line1}<br />
                {site.address.city}
              </address>
            </div>
            <div>
              <p className="eyebrow">Direct</p>
              <ul className="mt-4 space-y-2 text-[17px]">
                <li><a href={`mailto:${site.address.email}`} className="ulink">{site.address.email}</a></li>
                <li><a href={`tel:${site.address.phone.replace(/\s+/g, "")}`} className="ulink">{site.address.phone}</a></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Press &amp; speaking</p>
              <p className="mt-4 text-[17px]"><a href="mailto:press@pluto.agency" className="ulink">press@pluto.agency</a></p>
            </div>
            <div>
              <p className="eyebrow">Careers</p>
              <p className="mt-4 text-[17px]">
                We hire senior. If that&apos;s you, write to <a href="mailto:careers@pluto.agency" className="ulink">careers@pluto.agency</a>.
              </p>
            </div>
            <div className="card rounded-3xl p-8">
              <p className="label-mono">Office hours</p>
              <p className="display mt-4 text-2xl">Mon–Fri · 9:00–18:00 PT</p>
              <p className="mt-4 text-[15px] text-[var(--color-muted)]">
                New enquiries receive a response inside one business day.
              </p>
              <a href={`mailto:${site.address.email}`} className="btn btn-ghost mt-8">
                Skip the form <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
