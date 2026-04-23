"use client";
import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

const budgets = ["< $25k", "$25–75k", "$75–200k", "$200k+"];
const focus = ["Brand", "SEO & content", "Paid media", "Lifecycle", "Web", "Analytics"];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>(budgets[1]);

  const toggle = (f: string) =>
    setSelected((s) => (s.includes(f) ? s.filter((x) => x !== f) : [...s, f]));

  if (sent) {
    return (
      <div className="card rounded-3xl p-10">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-acid)]">
          <Check size={20} />
        </span>
        <h2 className="display mt-8 text-4xl">Message received.</h2>
        <p className="mt-4 max-w-md text-[17px] leading-relaxed text-[var(--color-muted)]">
          A senior partner will read your note personally and reply inside one business day.
          If it&apos;s urgent, email <a href="mailto:studio@pluto.agency" className="ulink">studio@pluto.agency</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid grid-cols-1 gap-8"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Field label="Your name" name="name" required />
        <Field label="Company" name="company" required />
        <Field type="email" label="Work email" name="email" required />
        <Field label="Role" name="role" />
      </div>

      <div>
        <p className="eyebrow">What should we focus on?</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {focus.map((f) => {
            const on = selected.includes(f);
            return (
              <button
                type="button"
                key={f}
                onClick={() => toggle(f)}
                className={`label-mono rounded-full border px-4 py-2 transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] ${
                  on
                    ? "bg-[var(--color-ink)] text-[var(--color-cream)] border-[var(--color-ink)]"
                    : "border-[var(--color-rule-strong)] hover:-translate-y-[1px]"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="eyebrow">Indicative budget (USD, annual)</p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {budgets.map((b) => (
            <button
              type="button"
              key={b}
              onClick={() => setBudget(b)}
              className={`label-mono rounded-full border px-4 py-3 transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] ${
                budget === b
                  ? "bg-[var(--color-coral)] text-[var(--color-ink)] border-[var(--color-coral)]"
                  : "border-[var(--color-rule-strong)]"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="eyebrow block" htmlFor="msg">What&apos;s the number you want to move?</label>
        <textarea
          id="msg"
          name="message"
          rows={5}
          required
          className="mt-3 w-full resize-none rounded-2xl border border-[var(--color-rule-strong)] bg-transparent p-4 text-[16px] leading-relaxed outline-none transition-colors focus:border-[var(--color-ink)]"
          placeholder="A sentence or two is plenty — context, current state, where you want to get to."
        />
      </div>

      <button type="submit" className="btn btn-primary self-start">
        Send enquiry <ArrowUpRight size={14} />
      </button>

      <p className="label-mono text-[var(--color-muted)] max-w-md">
        By submitting, you consent to Pluto processing your enquiry. Read our{" "}
        <a href="/privacy" className="ulink">privacy policy</a>.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="eyebrow">{label}{required && " *"}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-3 w-full border-b border-[var(--color-rule-strong)] bg-transparent pb-3 pt-1 text-[18px] outline-none transition-colors focus:border-[var(--color-ink)]"
      />
    </label>
  );
}
