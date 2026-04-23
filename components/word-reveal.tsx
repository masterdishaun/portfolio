"use client";
import { useEffect, useRef, type ElementType, type ReactNode, Children } from "react";

/**
 * Splits its text children into words/lines and animates each one into view
 * with a staggered mask-up effect. Accepts a single string or mixed nodes
 * (strings are split, non-string nodes pass through untouched).
 */
export default function WordReveal({
  as: Tag = "span",
  className = "",
  delay = 0,
  step = 55,
  children,
}: {
  as?: ElementType;
  className?: string;
  /** Start delay in ms */
  delay?: number;
  /** Per-word delay step in ms */
  step?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -5% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const nodes: ReactNode[] = [];
  let idx = 0;
  Children.forEach(children, (child, ci) => {
    if (typeof child === "string") {
      const parts = child.split(/(\s+)/);
      parts.forEach((p, pi) => {
        if (/^\s+$/.test(p)) {
          nodes.push(p);
        } else if (p.length) {
          const i = idx++;
          nodes.push(
            <span key={`w-${ci}-${pi}`} className="wr-word">
              <span
                className="wr-inner"
                style={{ transitionDelay: `${delay + i * step}ms` }}
              >
                {p}
              </span>
            </span>
          );
        }
      });
    } else {
      nodes.push(child);
    }
  });

  return (
    <Tag ref={ref as any} className={`word-reveal ${className}`}>
      {nodes}
    </Tag>
  );
}
