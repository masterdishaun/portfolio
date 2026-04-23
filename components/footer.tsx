import Link from "next/link";
import { Logo } from "./logo";
import { site, practiceAreas, offices } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative bg-[var(--color-ink)] text-[var(--color-parchment)] grain overflow-hidden">
      <div className="container-x pt-24 pb-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo invert />
            <p className="font-serif text-3xl md:text-4xl leading-[1.15] mt-10 max-w-md">
              Counsel with conviction. Outcomes that endure.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary" style={{ background: "var(--color-parchment)", color: "var(--color-ink)", borderColor: "var(--color-parchment)" }}>
                Book a consultation
              </Link>
              <a href={site.phoneHref} className="btn-ghost" style={{ color: "var(--color-parchment)", borderColor: "rgba(246,241,232,0.2)" }}>
                {site.phone}
              </a>
            </div>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10 text-sm">
            <div>
              <p className="eyebrow mb-5">Practice</p>
              <ul className="space-y-3 text-[var(--color-parchment)]/75">
                {practiceAreas.slice(0, 6).map((p) => (
                  <li key={p.slug}><Link className="hover:text-[var(--color-brass-2)]" href={`/practice-areas/${p.slug}`}>{p.title}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-5">Firm</p>
              <ul className="space-y-3 text-[var(--color-parchment)]/75">
                <li><Link className="hover:text-[var(--color-brass-2)]" href="/about">About</Link></li>
                <li><Link className="hover:text-[var(--color-brass-2)]" href="/services">All practice areas</Link></li>
                <li><Link className="hover:text-[var(--color-brass-2)]" href="/locations">Locations</Link></li>
                <li><Link className="hover:text-[var(--color-brass-2)]" href="/contact">Contact</Link></li>
                <li><Link className="hover:text-[var(--color-brass-2)]" href="/privacy">Privacy</Link></li>
                <li><Link className="hover:text-[var(--color-brass-2)]" href="/terms">Terms</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-5">Offices</p>
              <ul className="space-y-4 text-[var(--color-parchment)]/75">
                {offices.map((o) => (
                  <li key={o.city}>
                    <div className="text-[var(--color-parchment)]">{o.city}</div>
                    <div className="text-[12px] leading-relaxed mt-1">{o.address}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between text-[12px] text-[var(--color-parchment)]/55">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved. {site.sraNumber}.</p>
          <p>Authorised and regulated by the Solicitors Regulation Authority.</p>
          <p>
            Built by{" "}
            <a
              href="https://dishauncodjoe.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-parchment)]/80 hover:text-[var(--color-brass-2)] underline-offset-4 hover:underline transition-colors"
            >
              dishauncodjoe.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
