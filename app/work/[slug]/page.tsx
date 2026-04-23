import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import CtaBand from "@/components/cta-band";
import { caseStudies } from "@/lib/data";
import { ArrowUpRight, ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = caseStudies.find((x) => x.slug === params.slug);
  if (!c) return { title: "Case study" };
  return { title: `${c.client} — ${c.headline}`, description: c.summary };
}

export default function WorkDetail({ params }: { params: { slug: string } }) {
  const c = caseStudies.find((x) => x.slug === params.slug);
  if (!c) return notFound();

  const next = caseStudies[(caseStudies.findIndex((x) => x.slug === c.slug) + 1) % caseStudies.length];

  return (
    <>
      <PageHeader
        eyebrow={`${c.sector} · ${c.year}`}
        title={
          <>
            {c.client}<br />
            <span className="display-italic">{c.headline}</span>
          </>
        }
        lede={c.summary}
      />

      <section className="section">
        <div className="container-x">
          <Reveal>
            <div className="relative aspect-[16/8] overflow-hidden rounded-3xl border border-[var(--color-rule)]">
              <Image
                src={c.cover}
                alt={c.client}
                fill
                priority
                sizes="(min-width:1024px) 1200px, 100vw"
                className="object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-tr ${c.palette} mix-blend-multiply opacity-50`} />
            </div>
          </Reveal>

          <div className="mt-20 grid grid-cols-2 gap-px border border-[var(--color-rule)] bg-[var(--color-rule)] md:grid-cols-3">
            {c.stats.map((s, i) => (
              <Reveal key={s.k} delay={((i % 3) + 1) as 1 | 2 | 3} className="bg-[var(--color-cream)]">
                <div className="p-8">
                  <p className="display text-[clamp(34px,4vw,56px)]">{s.k}</p>
                  <p className="mt-4 label-mono text-[var(--color-muted)]">{s.v}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">The brief</p>
              <h2 className="display mt-4 text-[clamp(28px,3vw,44px)]">
                A credible business. A market that had stopped listening.
              </h2>
            </Reveal>
            <Reveal delay={2} className="lg:col-span-7 space-y-6 text-[17px] leading-relaxed text-[var(--color-ink)]/85">
              <p>
                {c.client} came to Pluto with an honest problem: a product the team and its customers
                loved, growth that had plateaued, and a marketing budget that was no longer defensible
                to the board. Our remit was to rebuild the system, not patch the funnel.
              </p>
              <p>
                We ran a two-week diagnostic across positioning, category, creative, channels and
                measurement. The headline finding: the brand had outgrown its message. The channels
                were fine — the argument they were making wasn&apos;t.
              </p>
            </Reveal>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">What we did</p>
              <h2 className="display mt-4 text-[clamp(28px,3vw,44px)]">
                A re-positioning, a re-built measurement stack, and twelve months of compounding work.
              </h2>
            </Reveal>
            <Reveal delay={2} className="lg:col-span-7">
              <ul className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
                {c.services.map((s, i) => (
                  <li key={s} className="flex items-center justify-between py-5">
                    <span className="label-mono">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display text-2xl">{s}</span>
                  </li>
                ))}
              </ul>
              <blockquote className="display mt-12 text-[clamp(24px,2.4vw,36px)] leading-[1.15] border-l-2 border-[var(--color-coral)] pl-6">
                “Pluto is the only agency we&apos;ve worked with that operates like a senior in-house team.
                They own the number.”
              </blockquote>
              <p className="mt-4 label-mono text-[var(--color-muted)]">
                — {c.client} leadership
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--color-rule)]">
        <div className="container-x flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <Link href="/work" className="inline-flex items-center gap-2 label-mono ulink">
            <ArrowLeft size={14} /> All case studies
          </Link>
          <Link href={`/work/${next.slug}`} className="inline-flex items-center gap-3 display text-2xl ulink">
            Next — {next.client} <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
