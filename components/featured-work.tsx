import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/lib/data";
import Reveal from "./reveal";
import Parallax from "./parallax";
import { ArrowUpRight } from "lucide-react";

export default function FeaturedWork() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal variant="mask-up">
            <p className="eyebrow">Selected work</p>
            <h2 className="display mt-4 text-[clamp(36px,5vw,72px)] max-w-[20ch]">
              Partnerships, not projects.
            </h2>
          </Reveal>
          <Reveal variant="slide-right" delay={2}>
            <Link href="/work" className="btn btn-ghost">
              All case studies <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {caseStudies.map((c, i) => (
            <Reveal
              key={c.slug}
              variant={i === 0 ? "scale" : i % 2 === 0 ? "slide-right" : "slide-left"}
              delay={((i % 3) + 1) as 1 | 2 | 3}
              className={
                i === 0
                  ? "lg:col-span-12"
                  : i === 1
                  ? "lg:col-span-7"
                  : "lg:col-span-5"
              }
            >
              <Link href={`/work/${c.slug}`} className="group block">
                <div className={`relative overflow-hidden rounded-3xl border border-[var(--color-rule)] ${i === 0 ? "aspect-[16/8]" : "aspect-[4/5]"}`}>
                  <Parallax strength={0.14} className="absolute inset-0">
                    <div className="absolute inset-[-10%]">
                      <Image
                        src={c.cover}
                        alt={`${c.client} — ${c.headline}`}
                        fill
                        sizes="(min-width:1024px) 1200px, 100vw"
                        className="object-cover transition-transform duration-[1400ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.06]"
                      />
                    </div>
                  </Parallax>
                  <div className={`absolute inset-0 bg-gradient-to-tr ${c.palette} mix-blend-multiply opacity-70`} />
                  <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-10 text-[var(--color-cream)]">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="label-mono opacity-80">{c.sector}</p>
                        <p className="display mt-2 text-3xl">{c.client}</p>
                      </div>
                      <span className="label-mono opacity-80">{c.year}</span>
                    </div>
                    <div className="flex items-end justify-between gap-10">
                      <h3 className="display max-w-[22ch] text-[clamp(22px,2.4vw,40px)]">{c.headline}</h3>
                      <span className="hidden sm:inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-cream)] text-[var(--color-ink)] transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:translate-x-1">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[15px] max-w-xl text-[var(--color-muted)] leading-relaxed">{c.summary}</p>
                  <ul className="flex flex-wrap gap-2">
                    {c.services.map((s) => (
                      <li key={s} className="label-mono rounded-full border border-[var(--color-rule-strong)] px-3 py-1">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
