import Reveal from "./reveal";

export default function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
}) {
  return (
    <section className="pt-[calc(var(--nav-h)+72px)] md:pt-[calc(var(--nav-h)+120px)] pb-16 md:pb-24 border-b border-[var(--color-rule)]">
      <div className="container-x">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
            <p className="eyebrow">{eyebrow}</p>
          </div>
        </Reveal>
        <Reveal delay={1}>
          <h1 className="display mt-8 text-[clamp(48px,8vw,128px)]">{title}</h1>
        </Reveal>
        {lede && (
          <Reveal delay={2}>
            <p className="lede mt-10 max-w-[64ch]">{lede}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
