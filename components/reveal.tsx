"use client";
import { useEffect, useRef, type ElementType, type ReactNode } from "react";

export type RevealVariant =
  | "up"
  | "up-lg"
  | "fade"
  | "scale"
  | "blur"
  | "slide-left"
  | "slide-right"
  | "mask-up"
  | "clip";

export default function Reveal({
  as: Tag = "div",
  delay = 0,
  variant = "up",
  stagger = false,
  once = true,
  threshold = 0.12,
  rootMargin = "0px 0px -10% 0px",
  className = "",
  children,
}: {
  as?: ElementType;
  delay?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  variant?: RevealVariant;
  /** If true, direct children receive incremental --i index for staggered reveal */
  stagger?: boolean;
  once?: boolean;
  threshold?: number;
  rootMargin?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (stagger) {
      Array.from(el.children).forEach((c, i) => {
        (c as HTMLElement).style.setProperty("--i", String(i));
        (c as HTMLElement).classList.add("reveal-child");
      });
    }

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      el.classList.add("is-in");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("is-in");
            if (once) io.unobserve(el);
          } else if (!once) {
            el.classList.remove("is-in");
          }
        });
      },
      { rootMargin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stagger, once, threshold, rootMargin]);

  const delayCls = delay ? ` reveal-delay-${delay}` : "";
  const staggerCls = stagger ? " reveal-stagger" : "";
  return (
    <Tag
      ref={ref as any}
      className={`reveal reveal-${variant}${delayCls}${staggerCls} ${className}`}
    >
      {children}
    </Tag>
  );
}
