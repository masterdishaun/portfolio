"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./logo";
import { navPrimary, site } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500`}
      style={{ transitionTimingFunction: "var(--ease-signature)" }}
    >
      <div
        className={`border-b transition-all`}
        style={{
          backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "blur(0px)",
          WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "blur(0px)",
          background: scrolled ? "rgba(243,238,226,0.82)" : "transparent",
          borderColor: scrolled ? "rgba(14,26,20,0.08)" : "transparent",
          transitionTimingFunction: "var(--ease-signature)",
          transitionDuration: "500ms",
        }}
      >
        <div className="container-x flex items-center justify-between" style={{ paddingTop: scrolled ? 14 : 22, paddingBottom: scrolled ? 14 : 22, transition: "padding 500ms var(--ease-signature)" }}>
          <Logo />
          <nav className="hidden lg:flex items-center gap-10">
            {navPrimary.map((n) => (
              <Link key={n.href} href={n.href} className="text-[13px] tracking-wide text-[var(--color-ink)]/80 hover:text-[var(--color-ink)] transition-colors">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={site.phoneHref} className="hidden md:inline-flex items-center gap-2 text-[13px] text-[var(--color-ink)]/80 hover:text-[var(--color-ink)]">
              <Phone size={14} /> {site.phone}
            </a>
            <Link href="/contact" className="btn-primary hidden md:inline-flex">
              Book consultation
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </Link>
            <button
              aria-label="Open menu"
              className="lg:hidden p-2 -mr-2 text-[var(--color-ink)]"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 bg-[var(--color-ink)] text-[var(--color-parchment)] transition-opacity duration-500 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        style={{ transitionTimingFunction: "var(--ease-signature)" }}
      >
        <div className="container-x flex items-center justify-between py-6">
          <Logo invert />
          <button aria-label="Close menu" onClick={() => setOpen(false)} className="p-2 -mr-2">
            <X size={22} />
          </button>
        </div>
        <div className="container-x pt-8 pb-16">
          <ul className="space-y-2">
            {navPrimary.map((n, i) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block font-serif text-5xl md:text-6xl leading-[1.05] py-2 hover:text-[var(--color-brass-2)] transition-colors"
                >
                  <span className="text-[var(--color-brass)] text-sm font-sans tracking-[0.3em] mr-4 align-middle">0{i + 1}</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-16 grid gap-3 text-sm text-[var(--color-parchment)]/70">
            <a href={site.phoneHref} className="link-underline w-fit">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="link-underline w-fit">{site.email}</a>
            <p className="mt-4">{site.address}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
