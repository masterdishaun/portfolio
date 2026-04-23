import { metrics } from "@/lib/data";
import Reveal from "./reveal";

export default function MetricsTicker() {
  return (
    <section className="section bg-[var(--color-ink)] text-[var(--color-cream)]">
      <div className="container-x">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[var(--color-acid)]" />
          <p className="eyebrow !text-[rgba(245,241,234,0.55)]">The receipts</p>
        </div>
        <h2 className="display mt-5 text-[clamp(40px,6vw,88px)] max-w-[20ch]">
          Work that holds up in a <span className="display-italic text-[var(--color-coral)]">board meeting</span>.
        </h2>

        <div className="mt-20 grid grid-cols-1 gap-px bg-[rgba(245,241,234,0.14)] md:grid-cols-2 lg:grid-cols-4 border-y border-[rgba(245,241,234,0.14)]">
          {metrics.map((m, i) => (
            <Reveal key={m.k} variant="up-lg" delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className="bg-[var(--color-ink)]">
              <div className="p-8 lg:p-10">
                <p className="display text-[clamp(44px,6vw,84px)] leading-none">{m.k}</p>
                <p className="mt-6 max-w-xs text-sm leading-relaxed text-[rgba(245,241,234,0.7)]">{m.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
