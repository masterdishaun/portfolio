import { accreditations } from "@/lib/site";

export function Marquee() {
  const items = [...accreditations, ...accreditations, ...accreditations];
  return (
    <div className="relative overflow-hidden border-y border-[var(--color-line)] py-6">
      <div className="marquee-track flex w-max gap-16 whitespace-nowrap">
        {items.map((a, i) => (
          <span key={i} className="font-serif text-xl md:text-2xl text-[var(--color-ink)]/70">
            {a}
            <span className="mx-8 text-[var(--color-brass)]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
