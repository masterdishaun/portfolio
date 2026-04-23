import Link from "next/link";
import { notFound } from "next/navigation";
import { practiceAreas } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { CTABanner } from "@/components/sections";

export function generateStaticParams() {
  return practiceAreas.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = practiceAreas.find((x) => x.slug === slug);
  return { title: p?.title ?? "Practice area" };
}

export default async function PracticeAreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = practiceAreas.find((p) => p.slug === slug);
  if (!area) return notFound();
  const idx = practiceAreas.findIndex((p) => p.slug === area.slug);
  const next = practiceAreas[(idx + 1) % practiceAreas.length];

  return (
    <>
      <section className="relative overflow-hidden pt-44 md:pt-56 pb-20 md:pb-24">
        <div className="container-x">
          <Reveal>
            <Link href="/services" className="eyebrow inline-flex items-center gap-2 mb-10">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M19 12H5M11 19l-7-7 7-7" /></svg>
              All practice areas
            </Link>
          </Reveal>
          <div className="grid grid-cols-12 gap-10 items-end">
            <div className="col-span-12 lg:col-span-8">
              <Reveal delay={1}>
                <p className="eyebrow line-accent mb-6">0{idx + 1} · {area.title}</p>
              </Reveal>
              <Reveal delay={2}>
                <h1 className="font-serif text-[clamp(2.5rem,6vw,5.75rem)] leading-[0.98] tracking-[-0.03em]">
                  {area.title}.
                </h1>
              </Reveal>
            </div>
            <div className="col-span-12 lg:col-span-4">
              <Reveal delay={3}>
                <p className="text-[var(--color-ink)]/70 border-t border-[var(--color-line)] pt-6 leading-relaxed">
                  {area.description}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-x">
          <Reveal>
            <div className="relative aspect-[21/9] overflow-hidden img-hover rounded-[2px]">
              <img src={area.image} alt={area.title} className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[var(--color-parchment-2)]">
        <div className="container-x grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-5">
            <Reveal><p className="eyebrow line-accent mb-5">What we do</p></Reveal>
            <Reveal delay={1}>
              <h2 className="font-serif text-4xl md:text-5xl leading-[1.02] tracking-[-0.02em]">
                Capabilities within {area.title.toLowerCase()}.
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-7">
            <ul className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
              {area.bullets.map((b, i) => (
                <Reveal key={b} delay={(i % 4) as 0 | 1 | 2 | 3}>
                  <li className="py-6 flex items-start gap-6">
                    <span className="font-serif text-sm text-[var(--color-brass)] w-10 shrink-0">0{i + 1}</span>
                    <span className="font-serif text-xl md:text-2xl leading-tight">{b}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--color-line)] border border-[var(--color-line)]">
              {[
                { t: "Initial conversation", d: "A confidential, no-fee call to scope your matter and explain your options." },
                { t: "Strategy & fee proposal", d: "Clear written advice and a transparent fee structure — fixed where possible." },
                { t: "Execute with rigour", d: "Partner-led delivery with weekly briefings and no surprises on cost or timing." },
              ].map((s, i) => (
                <div key={s.t} className="bg-[var(--color-parchment)] p-8 lg:p-10">
                  <span className="font-serif text-sm text-[var(--color-brass)]">Step 0{i + 1}</span>
                  <h3 className="font-serif text-2xl mt-10 leading-tight">{s.t}</h3>
                  <p className="mt-3 text-sm text-[var(--color-ink)]/70 leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Next practice area */}
      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <Link
            href={`/practice-areas/${next.slug}`}
            className="group block border-t border-[var(--color-line)] pt-10 grid grid-cols-12 gap-6 items-center"
          >
            <div className="col-span-12 md:col-span-5">
              <p className="eyebrow mb-3">Next practice area</p>
              <h3 className="font-serif text-4xl md:text-5xl leading-[1.02] tracking-[-0.02em] group-hover:text-[var(--color-brass)] transition-colors duration-700">
                {next.title}
              </h3>
            </div>
            <div className="col-span-12 md:col-span-5 text-[var(--color-ink)]/70">{next.short}</div>
            <div className="col-span-12 md:col-span-2 flex md:justify-end">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-[var(--color-ink)]/40 group-hover:text-[var(--color-brass)] group-hover:translate-x-2 transition-all duration-700">
                <path d="M7 17L17 7M17 7H9M17 7V15" />
              </svg>
            </div>
          </Link>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
