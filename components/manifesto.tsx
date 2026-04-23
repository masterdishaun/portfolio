import Image from "next/image";
import Reveal from "./reveal";
import Parallax from "./parallax";

export default function Manifesto() {
  return (
    <section className="section">
      <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal variant="mask-up" className="lg:col-span-5">
          <p className="eyebrow">Studio note — 001</p>
          <h2 className="display mt-5 text-[clamp(36px,5vw,72px)]">
            Growth is an act of <span className="display-italic">patience</span>,
            dressed up as urgency.
          </h2>
        </Reveal>

        <Reveal variant="blur" delay={2} className="lg:col-span-6 lg:col-start-7 self-center">
          <p className="lede">
            Most marketing is theatre. Campaigns that sprint to a deadline and evaporate by the next.
            We build the boring parts — the positioning, the measurement, the lifecycle — and then we
            do the brave ones. The result isn&apos;t a spike. It&apos;s a line that keeps going up.
          </p>
          <Reveal stagger variant="fade" delay={3} className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
            {[
              ["Senior pod", "Strategy + creative + engineering"],
              ["One number", "Owned, weekly, forever"],
              ["No handoffs", "The team that wins it ships it"],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="display text-2xl">{k}</p>
                <p className="mt-2 text-sm text-[var(--color-muted)] leading-snug">{v}</p>
              </div>
            ))}
          </Reveal>
        </Reveal>

        <Reveal variant="clip" delay={1} className="lg:col-span-12 mt-6">
          <div className="relative aspect-[16/7] overflow-hidden rounded-3xl border border-[var(--color-rule)]">
            <Parallax strength={0.18} className="absolute inset-0">
              <div className="absolute inset-[-12%]">
                <Image
                  src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=2400&auto=format&fit=crop"
                  alt="Pluto studio — founders and strategists at work"
                  fill
                  priority={false}
                  sizes="(min-width:1024px) 1200px, 100vw"
                  className="object-cover transition-transform duration-[1200ms] [transition-timing-function:var(--ease-out-expo)] hover:scale-[1.03]"
                />
              </div>
            </Parallax>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(11,13,23,0.35)] via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[var(--color-cream)]">
              <p className="label-mono">Studio — Valencia St, Mission, SF</p>
              <p className="label-mono">N 37.7599° · W 122.4211°</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
