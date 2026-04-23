import Link from "next/link";
import { services } from "@/lib/data";
import Reveal from "./reveal";
import { ArrowUpRight } from "lucide-react";

export default function ServicesGrid() {
  return (
    <section className="section bg-[var(--color-cream-2)]/60 border-y border-[var(--color-rule)]">
      <div className="container-x">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <Reveal variant="mask-up">
            <p className="eyebrow">Capabilities — 2026</p>
            <h2 className="display mt-4 text-[clamp(36px,5vw,72px)] max-w-[18ch]">
              Six capabilities. One senior team.
            </h2>
          </Reveal>
          <Reveal variant="blur" delay={2} className="max-w-md">
            <p className="lede">
              We engage where we can move the number. Sometimes that&apos;s paid. Often it&apos;s positioning,
              lifecycle or the site itself. We&apos;ll tell you honestly.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px bg-[var(--color-rule)] md:grid-cols-2 lg:grid-cols-3 border border-[var(--color-rule)]">
          {services.map((s, i) => (
            <Reveal key={s.slug} variant="scale" delay={((i % 3) + 1) as 1 | 2 | 3} className="bg-[var(--color-cream)]">
              <Link
                href="/services"
                className="group relative block h-full p-8 lg:p-10 transition-colors duration-500 [transition-timing-function:var(--ease-out-expo)] hover:bg-[var(--color-ink)] hover:text-[var(--color-cream)]"
              >
                <div className="flex items-start justify-between">
                  <span className="label-mono opacity-70">{s.n}</span>
                  <ArrowUpRight className="transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:translate-x-1" size={18} />
                </div>
                <h3 className="display mt-12 text-3xl lg:text-4xl">{s.title}</h3>
                <p className="mt-5 max-w-sm text-[15px] leading-relaxed opacity-80 group-hover:opacity-90">
                  {s.blurb}
                </p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {s.deliverables.map((d) => (
                    <li
                      key={d}
                      className="label-mono rounded-full border border-current/30 px-3 py-1 opacity-70 group-hover:opacity-100"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
