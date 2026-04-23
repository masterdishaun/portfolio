import { clientLogos } from "@/lib/data";

export default function Marquee() {
  const row = [...clientLogos, ...clientLogos];
  return (
    <section aria-label="Trusted by" className="border-y border-[var(--color-rule)] overflow-hidden">
      <div className="flex items-center gap-16 py-8 marquee-track whitespace-nowrap">
        {row.map((name, i) => (
          <span key={i} className="display text-[clamp(26px,3vw,40px)] leading-none opacity-80">
            {name}
            <span className="inline-block mx-10 h-1.5 w-1.5 rounded-full bg-[var(--color-coral)] align-middle" />
          </span>
        ))}
      </div>
    </section>
  );
}
