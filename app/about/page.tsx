import Image from "next/image";
import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import Testimonials from "@/components/testimonials";
import CtaBand from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Pluto is a San Francisco digital marketing studio — small, senior, and commercially literate.",
};

const team = [
  { name: "Mara Ellison", role: "Founder · Strategy", years: "17 yrs" },
  { name: "Silas Okafor", role: "Creative Director", years: "14 yrs" },
  { name: "June Park", role: "Head of Growth", years: "11 yrs" },
  { name: "Theo Rahimi", role: "Principal Engineer", years: "13 yrs" },
  { name: "Noor Anand", role: "Lifecycle Lead", years: "9 yrs" },
  { name: "Cass Merrick", role: "Senior Strategist", years: "10 yrs" },
];

const beliefs = [
  ["01", "Compounding beats spikes.", "A one-quarter win that evaporates is a liability. We build for the curve, not the campaign."],
  ["02", "Strategy is a sentence.", "If the plan can't be explained on a napkin, it can't be executed under pressure."],
  ["03", "Creative is a growth lever.", "Great work out-performs optimised work. We hire for taste and prove it on the dashboard."],
  ["04", "Own the number.", "We agree one metric with your board. Everything we do — or stop doing — is accountable to it."],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Studio — est. 2017"
        title={
          <>
            A small studio<br />
            with a <span className="display-italic">loud</span> signal.
          </>
        }
        lede="Pluto is nine senior practitioners — strategists, creative directors and growth engineers — working out of a studio in the Mission. No account managers, no juniors-in-disguise. The person who wins the work runs the work."
      />

      <section className="section">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">How we got here</p>
            <h2 className="display mt-4 text-[clamp(32px,4vw,56px)]">
              Nine years. Thirty-four clients. One quiet rule.
            </h2>
          </Reveal>
          <Reveal delay={2} className="lg:col-span-7 lg:col-start-6">
            <p className="lede">
              We started Pluto in 2017 after a decade inside in-house teams and big-network agencies.
              We kept seeing the same thing: brilliant plans, juniors executing them, and the number
              nobody could look at honestly. We built Pluto to be the opposite — small, senior, and
              ruthlessly accountable. The rule is simple: we only take on work where we can move the
              number, and we tell you when we can&apos;t.
            </p>
          </Reveal>
        </div>

        <div className="container-x mt-20">
          <Reveal>
            <div className="relative aspect-[16/7] overflow-hidden rounded-3xl border border-[var(--color-rule)]">
              <Image
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2400&auto=format&fit=crop"
                alt="The Pluto studio, Valencia Street, San Francisco"
                fill
                sizes="(min-width:1024px) 1200px, 100vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(11,13,23,0.3)] to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section border-t border-[var(--color-rule)]">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">What we believe</p>
            <h2 className="display mt-4 text-[clamp(36px,5vw,72px)] max-w-[16ch]">
              Four beliefs that run the studio.
            </h2>
          </Reveal>
          <ol className="mt-16 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
            {beliefs.map(([n, t, b], i) => (
              <Reveal key={n} as="li" delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="grid grid-cols-[64px_1fr] gap-6 py-10 md:grid-cols-[80px_1fr_1fr] md:gap-12">
                  <span className="label-mono pt-2">{n}</span>
                  <h3 className="display text-3xl md:text-4xl">{t}</h3>
                  <p className="text-[15px] leading-relaxed text-[var(--color-muted)] md:max-w-sm">{b}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-[var(--color-cream-2)]/70 border-y border-[var(--color-rule)]">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">The pod</p>
            <h2 className="display mt-4 text-[clamp(36px,5vw,72px)]">
              Nine people. No middle layer.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-px bg-[var(--color-rule)] border border-[var(--color-rule)] sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={((i % 3) + 1) as 1 | 2 | 3} className="bg-[var(--color-cream)]">
                <div className="p-8 lg:p-10">
                  <p className="label-mono text-[var(--color-muted)]">{String(i + 1).padStart(2, "0")} · {m.years}</p>
                  <p className="display mt-6 text-3xl">{m.name}</p>
                  <p className="mt-2 text-[15px] text-[var(--color-muted)]">{m.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CtaBand />
    </>
  );
}
