import Link from "next/link";
import { site, nav, services } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import BuiltByConsole from "./built-by-console";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[var(--color-ink)] text-[var(--color-cream)]">
      <div className="container-x py-20 md:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow !text-[rgba(245,241,234,0.55)]">Let&apos;s build something durable</p>
            <h2 className="display mt-4 text-[clamp(44px,7vw,96px)] leading-[0.95]">
              Marketing that <span className="display-italic text-[var(--color-coral)]">compounds</span>.
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn btn-coral">
                Start a project <ArrowUpRight size={14} />
              </Link>
              <a href={`mailto:${site.address.email}`} className="btn btn-ghost !text-[var(--color-cream)] !border-[rgba(245,241,234,0.25)] hover:!bg-[var(--color-cream)] hover:!text-[var(--color-ink)]">
                {site.address.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow !text-[rgba(245,241,234,0.55)]">Studio</p>
            <address className="not-italic mt-4 text-[var(--color-cream)]/90 leading-relaxed">
              {site.address.line1}<br />
              {site.address.city}<br />
              <a href={`tel:${site.address.phone.replace(/\s+/g, "")}`} className="ulink">{site.address.phone}</a>
            </address>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow !text-[rgba(245,241,234,0.55)]">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="ulink inline-flex items-center gap-2">
                    {s.label} <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-10 md:grid-cols-4">
          <div>
            <p className="eyebrow !text-[rgba(245,241,234,0.55)]">Navigate</p>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href} className="ulink">{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow !text-[rgba(245,241,234,0.55)]">Capabilities</p>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}><Link href="/services" className="ulink">{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-[rgba(245,241,234,0.55)]">Legal</p>
            <ul className="mt-4 space-y-2">
              <li><Link href="/privacy" className="ulink">Privacy Policy</Link></li>
              <li><Link href="/accessibility" className="ulink">Accessibility</Link></li>
              <li><Link href="/terms" className="ulink">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[rgba(245,241,234,0.12)] pt-8 md:flex-row md:items-center">
          <p className="label-mono !text-[rgba(245,241,234,0.55)]">© {year} Pluto Agency, Inc. San Francisco, CA.</p>
          <p className="label-mono !text-[rgba(245,241,234,0.55)]">
            Site by{" "}
            <a
              href="https://dishauncodjoe.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ulink !text-[var(--color-cream)] hover:!text-[var(--color-coral)]"
            >
              dishauncodjoe.com
            </a>
          </p>
        </div>
      </div>
      <BuiltByConsole />
    </footer>
  );
}
