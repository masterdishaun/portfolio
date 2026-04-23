"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

const EASE = [0.16, 1, 0.3, 1] as const;

const HEADLINE = [
  { t: "Counsel" },
  { t: "with" },
  { t: "conviction." },
  { t: "Outcomes", accent: true },
  { t: "that" },
  { t: "endure." },
];

const wordWrap: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};

const wordInner: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.1, ease: EASE } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: EASE, delay: 0.7 + i * 0.12 },
  }),
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section
      ref={ref}
      className="relative flex items-center overflow-hidden pt-32 pb-12 md:pt-36 md:pb-16 lg:min-h-[92svh]"
    >
      {/* ───── Backdrop ───── */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[var(--color-parchment)]" />
        <motion.div
          style={{ y: glowY }}
          className="absolute -top-48 -right-48 h-[720px] w-[720px] rounded-full opacity-35 blur-3xl"
        >
          <div
            className="h-full w-full"
            style={{ background: "radial-gradient(closest-side, #B8985C, transparent)" }}
          />
        </motion.div>
        <div
          className="absolute top-[28%] -left-40 h-[560px] w-[560px] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(closest-side, #1F3A2E, transparent)" }}
        />
        {/* fine grid */}
        <svg
          className="absolute inset-0 h-full w-full text-[var(--color-ink)] opacity-[0.035]"
          aria-hidden
        >
          <defs>
            <pattern id="hero-grid" width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M 72 0 L 0 0 0 72" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="container-x relative w-full"
      >
        <div className="grid grid-cols-12 items-end gap-8 lg:gap-12">
          {/* ───── Text column ───── */}
          <div className="col-span-12 lg:col-span-8">
            {/* Eyebrow + animated rule */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="mb-10 flex items-center gap-4"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
                className="block h-px w-10 origin-left bg-[var(--color-ink)]/50"
              />
              <span className="eyebrow">
                Est. {site.founded} · London · Manchester · Birmingham
              </span>
            </motion.div>

            {/* Headline — word-by-word mask reveal, two horizontal lines */}
            <h1 className="font-serif text-[clamp(2rem,4.4vw,4.5rem)] leading-[1.06] tracking-[-0.025em]">
              <span className="sr-only">
                Counsel with conviction. Outcomes that endure.
              </span>
              <motion.span
                aria-hidden
                variants={wordWrap}
                initial="hidden"
                animate="show"
                className="flex flex-wrap gap-x-[0.28em] gap-y-[0.1em]"
              >
                {HEADLINE.map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-[0.14em]">
                    <motion.span
                      variants={wordInner}
                      className={`inline-block whitespace-nowrap ${
                        w.accent ? "italic text-[var(--color-brass)]" : ""
                      }`}
                    >
                      {w.t}
                    </motion.span>
                  </span>
                ))}
              </motion.span>
            </h1>

            {/* Lede */}
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-8 max-w-xl text-[16px] leading-relaxed text-[var(--color-ink)]/70"
            >
              A modern UK law firm for the matters that define a life and a business —
              delivered with the rigour of the City and the attention of a family practice.
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link href="/contact" className="btn-primary group">
                Book a free consultation
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.6}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <Link href="/services" className="btn-ghost group">
                Explore practice areas
                <ArrowRight
                  size={14}
                  strokeWidth={1.6}
                  className="transition-transform duration-500 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            {/* Inline stat row */}
            <motion.div
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-10 hidden max-w-xl grid-cols-3 gap-6 border-t border-[var(--color-line)] pt-5 lg:grid"
            >
              {[
                { n: "27", l: "Years in practice" },
                { n: "96%", l: "Case success rate" },
                { n: "£1.4bn", l: "Transactional value" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-serif text-2xl leading-none tracking-[-0.02em]">
                    {s.n}
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.22em] text-[var(--color-ink)]/55">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ───── Image column ───── */}
          <div className="relative col-span-12 lg:col-span-4 lg:pl-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
              className="relative"
            >
              {/* Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
                <motion.div
                  style={{ y: imageY, scale: imageScale }}
                  className="absolute inset-0 h-[115%] -top-[7%]"
                >
                  <img
                    src="https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=1400&q=80"
                    alt="Luxton Solicitors — chambers interior"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 p-6 text-[var(--color-parchment)]"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(14,26,20,0.92), rgba(14,26,20,0.2) 60%, transparent)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-brass-2)]">
                      Ranked
                    </span>
                    <span className="inline-block h-px w-6 bg-current opacity-50" />
                  </div>
                  <p className="mt-2 font-serif text-xl leading-tight">
                    The Legal 500 · Chambers UK · Lexcel
                  </p>
                </div>
              </div>

              {/* Rotating circular badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: EASE, delay: 1.1 }}
                style={{ rotate: badgeRotate }}
                className="absolute -top-7 -left-7 hidden h-28 w-28 lg:block"
              >
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <defs>
                    <path
                      id="badge-circle"
                      d="M 50 50 m -38 0 a 38 38 0 1 1 76 0 a 38 38 0 1 1 -76 0"
                    />
                  </defs>
                  <circle
                    cx="50"
                    cy="50"
                    r="48"
                    fill="var(--color-ink)"
                    stroke="var(--color-brass)"
                    strokeOpacity="0.3"
                  />
                  <text
                    fill="var(--color-parchment)"
                    style={{ fontSize: 8, letterSpacing: "0.3em", textTransform: "uppercase" }}
                  >
                    <textPath href="#badge-circle">
                      Est. 1998 · Partner-led · SRA Regulated ·
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-[22px] text-[var(--color-brass-2)]">✦</span>
                </div>
              </motion.div>

              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 1.3 }}
                whileHover={{ y: -4 }}
                className="absolute -bottom-10 -left-6 w-[220px] border border-[var(--color-line)] bg-[var(--color-parchment)] p-5 shadow-[0_30px_60px_-30px_rgba(14,26,20,0.35)]"
              >
                <p className="eyebrow mb-3">Client trust</p>
                <p className="font-serif text-4xl leading-none tracking-[-0.02em]">
                  4.9<span className="text-[var(--color-brass)]">/5</span>
                </p>
                <p className="mt-3 text-[12px] leading-snug text-[var(--color-ink)]/60">
                  Independently reviewed across 312 client engagements.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1, ease: EASE }}
          className="mt-12 hidden items-center gap-4 text-[10px] uppercase tracking-[0.32em] text-[var(--color-ink)]/45 lg:flex"
        >
          <span>Scroll to explore</span>
          <span className="relative block h-8 w-px overflow-hidden bg-[var(--color-ink)]/15">
            <motion.span
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-0 h-4 bg-[var(--color-brass)]"
            />
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
