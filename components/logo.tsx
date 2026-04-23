import Link from "next/link";

export function Logo({ invert = false }: { invert?: boolean }) {
  const c = invert ? "text-[var(--color-parchment)]" : "text-[var(--color-ink)]";
  return (
    <Link href="/" aria-label="Luxton Solicitors" className={`group inline-flex items-center gap-3 ${c}`}>
      <svg width="30" height="30" viewBox="0 0 40 40" fill="none" aria-hidden className="shrink-0">
        <path
          d="M20 3 L34 10 V22 C34 30 28 35 20 37 C12 35 6 30 6 22 V10 Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="none"
        />
        <path d="M13 14 H27 M13 20 H27 M13 26 H22" stroke="currentColor" strokeWidth="1.1" />
      </svg>
      <span className="font-serif text-[22px] leading-none tracking-[-0.02em]">Luxton</span>
      <span className="hidden md:inline text-[10px] uppercase tracking-[0.3em] opacity-60">Solicitors</span>
    </Link>
  );
}
