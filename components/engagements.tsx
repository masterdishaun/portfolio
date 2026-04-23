import Link from "next/link";
import { engagements } from "@/lib/data";
import Reveal from "./reveal";
import { ArrowUpRight, Check } from "lucide-react";

export default function Engagements() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-end">
          <Reveal>
            <p className="eyebrow">Engagements</p>
            <h2 className="display mt-4 text-[clamp(36px,5vw,72px)] max-w-[18ch]">
              Three ways to work together.
            </h2>
          </Reveal>
          <Reveal delay={2} className="max-w-md md:justify-self-end">
            <p className="lede">
              Every engagement starts with a two-week diagnostic. If we&apos;re not the right partner, we&apos;ll
              tell you — and send a short-list of studios who are.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {engagements.map((e, i) => (
            <Reveal
              key={e.name}
              variant="scale"
              delay={((i % 3) + 1) as 1 | 2 | 3}
              className={`card relative rounded-3xl p-8 lg:p-10 ${
                e.accent ? "border-[var(--color-coral)] ring-1 ring-[var(--color-coral)]" : ""
              }`}
            >
              {e.accent && (
                <span className="absolute right-5 top-5 label-mono rounded-full bg-[var(--color-coral)] px-3 py-1 text-[var(--color-ink)]">
                  Most chosen
                </span>
              )}
              <p className="label-mono opacity-70">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-6 text-4xl">{e.name}</h3>
              <p className="display mt-3 text-2xl opacity-90">{e.price}</p>
              <p className="mt-2 label-mono text-[var(--color-muted)]">
                {e.cadence}
              </p>
              <p className="mt-6 text-[15px] leading-relaxed">
                <span className="text-[var(--color-muted)]">Best for </span>
                {e.best}.
              </p>
              <ul className="mt-8 space-y-3">
                {e.includes.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-[15px]">
                    <Check size={16} className="text-[var(--color-coral)] mt-1" />
                    {it}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`btn mt-10 w-full justify-center ${e.accent ? "btn-primary" : "btn-ghost"}`}
              >
                Enquire <ArrowUpRight size={14} />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
