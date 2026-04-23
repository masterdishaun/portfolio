import { process } from "@/lib/data";
import Reveal from "./reveal";

export default function Process() {
  return (
    <section className="section border-t border-[var(--color-rule)]">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal variant="slide-left" className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <p className="eyebrow">Method</p>
            <h2 className="display mt-4 text-[clamp(36px,5vw,72px)] max-w-[14ch]">
              Four quarters. One compounding loop.
            </h2>
            <p className="lede mt-6 max-w-md">
              Pluto engagements run on a rhythm designed to keep momentum without burning teams out.
              Predictable, transparent, and ruthlessly focused on the number.
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
              {process.map((p, i) => (
                <Reveal key={p.n} as="li" variant="slide-right" delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div className="grid grid-cols-[64px_1fr] gap-8 py-10">
                    <span className="label-mono pt-2">{p.n}</span>
                    <div>
                      <h3 className="display text-3xl md:text-4xl">{p.title}</h3>
                      <p className="mt-4 text-[15px] max-w-xl leading-relaxed text-[var(--color-muted)]">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
