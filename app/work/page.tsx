import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import CtaBand from "@/components/cta-band";
import Testimonials from "@/components/testimonials";
import { caseStudies } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected case studies from Pluto — brand, demand and growth engagements across DTC, B2B SaaS and hospitality.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work — 2020/26"
        title={
          <>
            Partnerships,<br />
            not <span className="display-italic">projects</span>.
          </>
        }
        lede="A small selection of clients we've helped compound. Full case studies available on request — some engagements are under NDA."
      />

      <section className="section">
        <div className="container-x space-y-20">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <Link href={`/work/${c.slug}`} className="group block">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[var(--color-rule)]">
                      <Image
                        src={c.cover}
                        alt={`${c.client} — ${c.headline}`}
                        fill
                        sizes="(min-width:1024px) 900px, 100vw"
                        className="object-cover transition-transform duration-[1400ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.04]"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-tr ${c.palette} mix-blend-multiply opacity-60`} />
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <div className="flex items-center justify-between">
                      <p className="label-mono text-[var(--color-muted)]">{c.sector}</p>
                      <p className="label-mono text-[var(--color-muted)]">{c.year}</p>
                    </div>
                    <p className="display mt-6 text-4xl">{c.client}</p>
                    <h3 className="display mt-4 text-[clamp(28px,3vw,44px)] max-w-[22ch]">{c.headline}</h3>
                    <p className="mt-6 text-[15px] leading-relaxed text-[var(--color-muted)]">{c.summary}</p>
                    <div className="mt-8 grid grid-cols-3 gap-6">
                      {c.stats.map((s) => (
                        <div key={s.k}>
                          <p className="display text-2xl">{s.k}</p>
                          <p className="mt-1 label-mono text-[var(--color-muted)]">{s.v}</p>
                        </div>
                      ))}
                    </div>
                    <span className="btn btn-ghost mt-10">
                      Read the case <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Testimonials />
      <CtaBand />
    </>
  );
}
