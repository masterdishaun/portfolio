import Link from "next/link";
import { Reveal } from "./reveal";
import { practiceAreas, stats, people, offices, testimonials } from "@/lib/site";

/* ───── Practice Areas grid ───── */
export function PracticeAreasSection() {
  return (
    <section id="practice" className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-8 items-end mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-6">
            <Reveal>
              <p className="eyebrow mb-5 line-accent">Practice Areas</p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-serif text-4xl md:text-6xl leading-[1.02] tracking-[-0.02em]">
                Straightforward legal counsel. <em className="italic text-[var(--color-brass)]">No surprises.</em>
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <Reveal delay={2}>
              <p className="text-[var(--color-ink)]/70 text-[17px] leading-relaxed">
                Seven core disciplines, one consistent standard. Every matter is led by a partner and supported by a dedicated team with the expertise it demands.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--color-line)] border border-[var(--color-line)]">
          {practiceAreas.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) as 0 | 1 | 2}>
              <Link
                href={`/practice-areas/${p.slug}`}
                className="group relative block bg-[var(--color-parchment)] p-8 lg:p-10 min-h-[340px] card-lift"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-sm text-[var(--color-brass)]">0{i + 1}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="text-[var(--color-ink)]/40 group-hover:text-[var(--color-brass)] group-hover:translate-x-1 transition-all duration-500">
                    <path d="M7 17L17 7M17 7H9M17 7V15" />
                  </svg>
                </div>
                <h3 className="mt-16 font-serif text-2xl md:text-[28px] leading-tight">{p.title}</h3>
                <p className="mt-4 text-sm text-[var(--color-ink)]/65 leading-relaxed">{p.short}</p>
                <div className="absolute bottom-8 left-8 right-8 h-px bg-[var(--color-line)] group-hover:bg-[var(--color-brass)] transition-colors duration-500" />
              </Link>
            </Reveal>
          ))}
          <Reveal delay={2}>
            <Link
              href="/services"
              className="group relative flex flex-col justify-between bg-[var(--color-ink)] text-[var(--color-parchment)] p-8 lg:p-10 min-h-[340px] card-lift"
            >
              <span className="eyebrow" style={{ color: "var(--color-brass-2)" }}>Full directory</span>
              <div>
                <h3 className="font-serif text-2xl md:text-[28px] leading-tight">
                  View all practice areas →
                </h3>
                <p className="mt-3 text-sm text-[var(--color-parchment)]/60">
                  Including notary services, sponsor licence management and contentious probate.
                </p>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───── Stats / Firm statement ───── */
export function FirmStatement() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-parchment)] grain py-28 md:py-40">
      <div className="container-x grid grid-cols-12 gap-10">
        <div className="col-span-12 lg:col-span-7">
          <Reveal>
            <p className="eyebrow line-accent mb-6" style={{ color: "var(--color-brass-2)" }}>The firm</p>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.02] tracking-[-0.02em]">
              For twenty-seven years we have advised the people and businesses who choose their counsel carefully.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-10 max-w-xl text-[var(--color-parchment)]/70 text-[17px] leading-relaxed">
              Luxton was founded on a simple belief: that excellent legal work is a product of excellent judgement, and excellent judgement requires the time to listen. It is a belief we have never compromised.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary" style={{ background: "var(--color-parchment)", color: "var(--color-ink)", borderColor: "var(--color-parchment)" }}>
                About the firm
              </Link>
              <Link href="/contact" className="btn-ghost" style={{ color: "var(--color-parchment)", borderColor: "rgba(246,241,232,0.25)" }}>
                Speak to a partner
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:pl-8 grid grid-cols-2 gap-8 content-end">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={(i % 4) as 0 | 1 | 2 | 3}>
              <div className="border-t border-white/15 pt-6">
                <div className="font-serif text-5xl md:text-6xl tracking-[-0.03em]">{s.n}</div>
                <div className="mt-2 text-[12px] uppercase tracking-[0.22em] text-[var(--color-parchment)]/60">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───── Team ───── */
export function TeamSection({ limit }: { limit?: number }) {
  const list = limit ? people.slice(0, limit) : people;
  return (
    <section className="py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <Reveal><p className="eyebrow line-accent mb-5">Our people</p></Reveal>
            <Reveal delay={1}>
              <h2 className="font-serif text-4xl md:text-6xl leading-[1.02] max-w-3xl tracking-[-0.02em]">
                Partners who answer the phone. Associates who know your file.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <Link href="/about" className="btn-ghost self-start md:self-end">Meet the team</Link>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {list.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) as 0 | 1 | 2 | 3}>
              <div className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] img-hover bg-[var(--color-parchment-2)]">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                </div>
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-serif text-xl leading-tight">{p.name}</p>
                    <p className="text-[13px] text-[var(--color-ink)]/60 mt-1">{p.role}</p>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-brass)] text-right mt-1">{p.area}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───── Testimonials ───── */
export function TestimonialsSection() {
  return (
    <section className="relative py-28 md:py-40 bg-[var(--color-parchment-2)]">
      <div className="container-x">
        <Reveal><p className="eyebrow line-accent mb-6">In their words</p></Reveal>
        <Reveal delay={1}>
          <h2 className="font-serif text-4xl md:text-6xl leading-[1.02] tracking-[-0.02em] max-w-3xl">
            The work speaks. So do our clients.
          </h2>
        </Reveal>
        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--color-line)] border border-[var(--color-line)]">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) as 0 | 1}>
              <figure className="bg-[var(--color-parchment-2)] p-8 md:p-12 h-full">
                <svg width="28" height="22" viewBox="0 0 28 22" className="text-[var(--color-brass)]" fill="currentColor">
                  <path d="M0 22V12C0 5.373 5.373 0 12 0v4a8 8 0 00-8 8h8v10H0zm16 0V12c0-6.627 5.373-12 12-12v4a8 8 0 00-8 8h8v10H16z" />
                </svg>
                <blockquote className="mt-6 font-serif text-xl md:text-2xl leading-[1.35]">"{t.quote}"</blockquote>
                <figcaption className="mt-8 pt-6 border-t border-[var(--color-line)] flex items-center justify-between">
                  <div>
                    <p className="text-sm">{t.name}</p>
                    <p className="text-[12px] text-[var(--color-ink)]/55">{t.role}</p>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-brass)]">Verified</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───── Locations / Offices ───── */
export function OfficesSection() {
  return (
    <section className="py-28 md:py-40">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-8 items-end mb-16">
          <div className="col-span-12 md:col-span-6">
            <Reveal><p className="eyebrow line-accent mb-5">Locations</p></Reveal>
            <Reveal delay={1}>
              <h2 className="font-serif text-4xl md:text-6xl leading-[1.02] tracking-[-0.02em]">
                Three cities. <em className="italic text-[var(--color-brass)]">One standard.</em>
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <Reveal delay={2}>
              <p className="text-[var(--color-ink)]/70 text-[17px] leading-relaxed">
                Visit us in London, Manchester or Birmingham — or instruct us remotely. Every client receives the same partner-led attention.
              </p>
            </Reveal>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {offices.map((o, i) => (
            <Reveal key={o.city} delay={(i % 3) as 0 | 1 | 2}>
              <article className="group flex flex-col card-lift border border-[var(--color-line)] bg-[var(--color-parchment)]">
                <div className="relative aspect-[4/3] overflow-hidden img-hover">
                  <img src={o.image} alt={o.city} className="h-full w-full object-cover" />
                  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] bg-[var(--color-ink)] text-[var(--color-parchment)] px-3 py-1.5">{o.city}</span>
                </div>
                <div className="p-7">
                  <h3 className="font-serif text-2xl leading-tight">{o.city}</h3>
                  <p className="mt-3 text-sm text-[var(--color-ink)]/70 leading-relaxed">{o.address}</p>
                  <dl className="mt-6 grid grid-cols-1 gap-2 text-sm">
                    <div className="flex justify-between gap-4 border-t border-[var(--color-line)] pt-3"><dt className="text-[var(--color-ink)]/55">Phone</dt><dd>{o.phone}</dd></div>
                    <div className="flex justify-between gap-4 border-t border-[var(--color-line)] pt-3"><dt className="text-[var(--color-ink)]/55">Email</dt><dd className="truncate max-w-[60%]">{o.email}</dd></div>
                    <div className="flex justify-between gap-4 border-t border-[var(--color-line)] pt-3"><dt className="text-[var(--color-ink)]/55">Hours</dt><dd>{o.hours}</dd></div>
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───── CTA banner ───── */
export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-parchment)] grain">
      <div className="container-x py-24 md:py-32 text-center">
        <Reveal><p className="eyebrow mb-8" style={{ color: "var(--color-brass-2)" }}>Begin with a conversation</p></Reveal>
        <Reveal delay={1}>
          <h2 className="font-serif text-5xl md:text-7xl lg:text-[7.5rem] leading-[0.98] tracking-[-0.03em] mx-auto max-w-5xl">
            Ready to speak with a partner?
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="mt-8 text-[var(--color-parchment)]/70 max-w-xl mx-auto text-[17px]">
            Your first consultation is complimentary and entirely confidential. Tell us what's happening — we will tell you, plainly, what we can do.
          </p>
        </Reveal>
        <Reveal delay={3}>
          <div className="mt-12 flex flex-wrap gap-3 justify-center">
            <Link href="/contact" className="btn-primary" style={{ background: "var(--color-parchment)", color: "var(--color-ink)", borderColor: "var(--color-parchment)" }}>
              Book a free consultation
            </Link>
            <Link href="/services" className="btn-ghost" style={{ color: "var(--color-parchment)", borderColor: "rgba(246,241,232,0.2)" }}>
              Browse practice areas
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───── Approach / why us ───── */
export function ApproachSection() {
  const items = [
    { n: "01", t: "Partner-led always", d: "Every matter is led by a partner. No hand-offs, no surprises — accountability sits where it should." },
    { n: "02", t: "Plain-English advice", d: "We translate complexity into clear options. You will always understand what's happening, and why." },
    { n: "03", t: "Commercial realism", d: "Legal answers must work in the real world. We pair legal rigour with commercial sense." },
    { n: "04", t: "Transparent fees", d: "Fixed fees where we can, clear estimates everywhere else. You will never be surprised by a bill." },
  ];
  return (
    <section className="py-28 md:py-40 bg-[var(--color-parchment-2)]">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-5">
            <Reveal><p className="eyebrow line-accent mb-5">Our approach</p></Reveal>
            <Reveal delay={1}>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.02em]">
                Four commitments we make to every client.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-8 text-[var(--color-ink)]/70 text-[17px] leading-relaxed">
                These are not marketing lines. They are the working principles every Luxton lawyer is measured against.
              </p>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--color-line)] border border-[var(--color-line)]">
            {items.map((it, i) => (
              <Reveal key={it.n} delay={(i % 2) as 0 | 1}>
                <div className="bg-[var(--color-parchment-2)] p-8 lg:p-10 h-full">
                  <div className="flex items-center gap-3 mb-10">
                    <span className="font-serif text-sm text-[var(--color-brass)]">{it.n}</span>
                    <span className="rule w-10" />
                  </div>
                  <h3 className="font-serif text-2xl leading-tight">{it.t}</h3>
                  <p className="mt-4 text-sm text-[var(--color-ink)]/70 leading-relaxed">{it.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
