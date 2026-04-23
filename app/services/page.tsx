import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CTABanner } from "@/components/sections";
import { practiceAreas } from "@/lib/site";

export const metadata = { title: "Practice areas" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Practice Areas"
        title="The full breadth of our counsel,"
        accent="without the jargon."
        lede="Seven core disciplines, each led by a recognised specialist. Select an area to learn how we work, who we work with, and what to expect."
      />

      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <div className="border-t border-[var(--color-line)]">
            {practiceAreas.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) as 0 | 1 | 2}>
                <Link
                  href={`/practice-areas/${p.slug}`}
                  className="group grid grid-cols-12 gap-6 items-center py-10 md:py-12 border-b border-[var(--color-line)] hover:px-4 transition-[padding] duration-700"
                  style={{ transitionTimingFunction: "var(--ease-signature)" }}
                >
                  <div className="col-span-1 font-serif text-sm text-[var(--color-brass)]">0{i + 1}</div>
                  <div className="col-span-12 md:col-span-5">
                    <h3 className="font-serif text-3xl md:text-5xl leading-[1.02] tracking-[-0.02em] group-hover:text-[var(--color-brass)] transition-colors duration-700">
                      {p.title}
                    </h3>
                  </div>
                  <div className="col-span-12 md:col-span-5 text-[var(--color-ink)]/70 text-[15px] leading-relaxed">
                    {p.short}
                  </div>
                  <div className="col-span-12 md:col-span-1 flex md:justify-end">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="text-[var(--color-ink)]/40 group-hover:text-[var(--color-brass)] group-hover:translate-x-2 transition-all duration-700">
                      <path d="M7 17L17 7M17 7H9M17 7V15" />
                    </svg>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
