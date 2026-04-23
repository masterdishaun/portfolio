import { testimonials } from "@/lib/data";
import Reveal from "./reveal";

export default function Testimonials() {
  return (
    <section className="section bg-[var(--color-cream-2)]/70 border-y border-[var(--color-rule)]">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">What clients say</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} variant="blur" delay={((i % 3) + 1) as 1 | 2 | 3} className="card rounded-3xl p-8 lg:p-10">
              <svg width="32" height="24" viewBox="0 0 32 24" className="text-[var(--color-coral)]" aria-hidden>
                <path
                  fill="currentColor"
                  d="M0 24V14C0 6.268 6.268 0 14 0v4c-5.523 0-10 4.477-10 10h6v10H0zm18 0V14c0-7.732 6.268-14 14-14v4c-5.523 0-10 4.477-10 10h6v10H18z"
                />
              </svg>
              <blockquote className="display mt-6 text-[clamp(22px,2vw,30px)] leading-[1.15]">
                “{t.quote}”
              </blockquote>
              <div className="mt-10 hairline" />
              <footer className="mt-6">
                <p className="display text-xl">{t.name}</p>
                <p className="label-mono mt-1 text-[var(--color-muted)]">{t.role}</p>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
