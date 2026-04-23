"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import Magnetic from "./magnetic";
import Reveal from "./reveal";
import WordReveal from "./word-reveal";

export default function Hero() {
  const haloRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = haloRef.current;
      if (!el) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* halo */}
      <div
        ref={haloRef}
        aria-hidden
        className="halo pointer-events-none absolute -top-40 left-1/2 h-[780px] w-[780px] -translate-x-1/2 rounded-full blur-3xl opacity-60 transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,106,61,0.55), rgba(255,106,61,0) 70%), radial-gradient(closest-side, rgba(200,255,62,0.35), rgba(200,255,62,0) 70%)",
        }}
      />

      <div className="container-x relative pt-[calc(var(--nav-h)+56px)] pb-20 md:pt-[calc(var(--nav-h)+120px)] md:pb-28">
        <Reveal variant="fade" className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[var(--color-coral)] animate-pulse" />
          <p className="eyebrow">Pluto — Digital Marketing · San Francisco</p>
        </Reveal>

        <h1 className="display mt-8 text-[clamp(56px,10vw,168px)]">
          <WordReveal as="span" className="block">Marketing</WordReveal>
          <WordReveal as="span" className="block" delay={140}>
            that <span className="display-italic">compounds</span>.
          </WordReveal>
        </h1>

        <div className="mt-14 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <Reveal variant="blur" delay={2} className="lg:col-span-6 max-w-[56ch]">
            <p className="lede">
              We&apos;re the senior partner for founders and marketing leaders who want durable growth — a
              positioning that resonates, channels that earn attention, and a measurement stack that proves
              every dollar. No juniors-in-disguise. No rented momentum.
            </p>
          </Reveal>

          <Reveal variant="up" delay={3} className="lg:col-span-4 lg:col-start-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link href="/contact" className="btn btn-primary">
                Start a project <ArrowUpRight size={14} />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/work" className="btn btn-ghost">See the work</Link>
            </Magnetic>
          </Reveal>
        </div>

        <div className="mt-20 flex items-center justify-between border-t border-[var(--color-rule)] pt-6">
          <div className="flex items-center gap-3">
            <ArrowDown size={14} />
            <span className="label-mono">Scroll</span>
          </div>
          <span className="label-mono hidden sm:block">Est. 2017 · 34 clients · 4 continents</span>
          <span className="label-mono">01 / 07</span>
        </div>
      </div>
    </section>
  );
}
