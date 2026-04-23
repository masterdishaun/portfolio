"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Vertical parallax wrapper. Shifts its child on scroll using a cheap
 * rAF loop + transform. Strength ~0.05 – 0.3 works best.
 */
export default function Parallax({
  children,
  strength = 0.12,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement | null>(null);
  const inner = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const w = wrap.current;
    const i = inner.current;
    if (!w || !i) return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    let ticking = false;
    let inView = false;

    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView) schedule();
      },
      { rootMargin: "100px 0px" }
    );
    io.observe(w);

    const apply = () => {
      ticking = false;
      if (!w || !i) return;
      const r = w.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // -0.5 … 0.5 across the viewport
      const progress = (r.top + r.height / 2 - vh / 2) / vh;
      const y = -progress * 100 * strength;
      i.style.transform = `translate3d(0, ${y.toFixed(2)}%, 0)`;
    };

    const schedule = () => {
      if (ticking) return;
      ticking = true;
      raf = requestAnimationFrame(apply);
    };

    const onScroll = () => {
      if (inView) schedule();
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
    };
  }, [strength]);

  return (
    <div ref={wrap} className={`parallax-wrap ${className}`}>
      <div ref={inner} className="parallax-inner">
        {children}
      </div>
    </div>
  );
}
