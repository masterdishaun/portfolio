import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import Process from "@/components/process";
import Engagements from "@/components/engagements";
import CtaBand from "@/components/cta-band";
import FAQ from "@/components/faq";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Six capabilities — brand, SEO, paid, lifecycle, web, analytics — delivered by a senior Pluto pod.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title={
          <>
            Six capabilities.<br />
            <span className="display-italic">One</span> senior team.
          </>
        }
        lede="We staff every engagement with the same small pod: a strategist, a creative director, a growth engineer. The capability stack below is how that pod earns you compounding growth."
      />

      <section className="section">
        <div className="container-x">
          <ol className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
            {services.map((s, i) => (
              <Reveal key={s.slug} as="li" delay={((i % 3) + 1) as 1 | 2 | 3}>
                <article className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:gap-16">
                  <div className="flex items-start gap-6 lg:col-span-5">
                    <span className="label-mono pt-2">{s.n}</span>
                    <h2 className="display text-[clamp(32px,4vw,56px)]">{s.title}</h2>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="lede">{s.blurb}</p>
                    <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
                      {s.deliverables.map((d) => (
                        <li
                          key={d}
                          className="label-mono rounded-full border border-[var(--color-rule-strong)] px-3 py-2 text-center"
                        >
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Process />
      <Engagements />
      <FAQ />
      <CtaBand />
    </>
  );
}
