"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/data";
import Magnetic from "./magnetic";
import { Menu, X } from "lucide-react";

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[padding,background,backdrop-filter,border-color] duration-500 [transition-timing-function:var(--ease-out-expo)] ${
        scrolled
          ? "py-3 bg-[rgba(245,241,234,0.78)] backdrop-blur-xl backdrop-saturate-150 border-b border-[var(--color-rule)]"
          : "py-5 bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-6">
        <Link href="/" aria-label="Pluto — home" className="flex items-center gap-2">
          <Magnetic strength={10}>
            <span className="flex items-center gap-2">
              <span className="relative inline-flex h-6 w-6 items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-[var(--color-ink)]" />
                <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[var(--color-coral)]" />
              </span>
              <span className="display text-[22px] leading-none">{site.name}</span>
            </span>
          </Magnetic>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((n) => {
            const active = pathname === n.href || (n.href !== "/" && pathname.startsWith(n.href));
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`label-mono ulink ${active ? "text-[var(--color-ink)]" : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"}`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Magnetic>
            <Link href="/contact" className="btn btn-primary">Start a project</Link>
          </Magnetic>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-rule-strong)]"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden container-x mt-4">
          <div className="rounded-3xl border border-[var(--color-rule)] bg-[var(--color-cream)] p-6">
            <ul className="flex flex-col divide-y divide-[var(--color-rule)]">
              {nav.map((n) => (
                <li key={n.href} className="py-3">
                  <Link href={n.href} className="display text-3xl">{n.label}</Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-primary mt-6 w-full justify-center">
              Start a project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
