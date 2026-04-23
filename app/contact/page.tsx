import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { site, offices } from "@/lib/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Tell us what's happening."
        accent="We'll tell you how we can help."
        lede="Every first consultation is complimentary and entirely confidential. A partner will respond within one working day."
      />

      <section className="pb-24 md:pb-32">
        <div className="container-x grid grid-cols-12 gap-10 lg:gap-16">
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <div className="space-y-10">
                <div>
                  <p className="eyebrow mb-3">Speak with us</p>
                  <a href={site.phoneHref} className="font-serif text-3xl md:text-4xl link-underline">{site.phone}</a>
                  <p className="mt-2 text-sm text-[var(--color-ink)]/60">Mon–Fri, 8:30am – 6:30pm</p>
                </div>
                <div>
                  <p className="eyebrow mb-3">Write to us</p>
                  <a href={`mailto:${site.email}`} className="font-serif text-2xl md:text-3xl link-underline">{site.email}</a>
                </div>
                <div className="border-t border-[var(--color-line)] pt-8 space-y-6">
                  <p className="eyebrow">Our offices</p>
                  {offices.map((o) => (
                    <div key={o.city} className="text-sm">
                      <p className="font-serif text-lg">{o.city}</p>
                      <p className="text-[var(--color-ink)]/70 mt-1 leading-relaxed">{o.address}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <Reveal delay={1}>
              <div className="border border-[var(--color-line)] bg-[var(--color-parchment)] p-8 md:p-12">
                <p className="eyebrow line-accent mb-6">Send an enquiry</p>
                <h2 className="font-serif text-3xl md:text-4xl leading-[1.05] tracking-[-0.02em] mb-10">
                  A partner will respond within one working day.
                </h2>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
