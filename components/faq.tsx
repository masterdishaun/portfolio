"use client";
import { useState } from "react";
import { faqs } from "@/lib/data";
import Reveal from "./reveal";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section border-t border-[var(--color-rule)]">
      <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">Frequent questions</p>
          <h2 className="display mt-4 text-[clamp(36px,5vw,64px)] max-w-[14ch]">
            Asked <span className="display-italic">honestly</span>. Answered the same way.
          </h2>
        </Reveal>

        <div className="lg:col-span-8">
          <ul className="border-y border-[var(--color-rule-strong)]">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-b border-[var(--color-rule)] last:border-b-0">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-8 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="display text-2xl md:text-3xl">{f.q}</span>
                    <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[var(--color-rule-strong)]">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  <div
                    className="grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 [transition-timing-function:var(--ease-out-expo)]"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-8 max-w-xl text-[15px] leading-relaxed text-[var(--color-muted)]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
