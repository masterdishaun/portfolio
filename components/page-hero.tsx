import { Reveal } from "./reveal";

export function PageHero({
  eyebrow,
  title,
  lede,
  accent,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  accent?: string;
}) {
  return (
    <section className="relative overflow-hidden pt-44 md:pt-56 pb-20 md:pb-28">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute -top-40 right-0 h-[520px] w-[520px] rounded-full blur-3xl opacity-25"
          style={{ background: "radial-gradient(closest-side, #B8985C, transparent)" }}
        />
      </div>
      <div className="container-x">
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <span className="rule w-10" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
        </Reveal>
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-12 lg:col-span-9">
            <Reveal delay={1}>
              <h1 className="font-serif text-[clamp(2.75rem,6.5vw,6.25rem)] leading-[0.98] tracking-[-0.03em]">
                {title}
                {accent ? <> <em className="italic text-[var(--color-brass)]">{accent}</em></> : null}
              </h1>
            </Reveal>
          </div>
          {lede && (
            <div className="col-span-12 lg:col-span-3">
              <Reveal delay={2}>
                <p className="text-[var(--color-ink)]/70 text-[15px] leading-relaxed border-t border-[var(--color-line)] pt-6">
                  {lede}
                </p>
              </Reveal>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
