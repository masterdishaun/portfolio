"use client";
import { useState } from "react";
import { practiceAreas } from "@/lib/site";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-7"
    >
      <Field label="Full name" name="name" required />
      <Field label="Email" name="email" type="email" required />
      <Field label="Phone" name="phone" type="tel" />
      <div className="flex flex-col gap-2">
        <label className="eyebrow">Practice area</label>
        <select
          name="area"
          defaultValue=""
          className="bg-transparent border-b border-[var(--color-ink)]/20 py-3 text-[15px] focus:outline-none focus:border-[var(--color-ink)] transition-colors"
        >
          <option value="" disabled>Select a practice area</option>
          {practiceAreas.map((p) => (
            <option key={p.slug} value={p.slug}>{p.title}</option>
          ))}
          <option value="other">Something else</option>
        </select>
      </div>
      <div className="md:col-span-2 flex flex-col gap-2">
        <label className="eyebrow">How can we help?</label>
        <textarea
          name="message"
          rows={5}
          required
          className="bg-transparent border-b border-[var(--color-ink)]/20 py-3 text-[15px] resize-none focus:outline-none focus:border-[var(--color-ink)] transition-colors"
          placeholder="Briefly describe your matter. Everything you share is treated in strict confidence."
        />
      </div>
      <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-4">
        <p className="text-[12px] text-[var(--color-ink)]/55 max-w-sm">
          By submitting this form you consent to us contacting you about your enquiry. See our <a className="link-underline" href="/privacy">privacy policy</a>.
        </p>
        <button className="btn-primary" type="submit">
          {submitted ? "Message sent" : "Send enquiry"}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
        </button>
      </div>
      {submitted && (
        <div className="md:col-span-2 rounded-[2px] border border-[var(--color-brass)]/40 bg-[var(--color-brass)]/5 text-sm px-5 py-4">
          Thank you — a partner will be in touch within one working day.
        </div>
      )}
    </form>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="eyebrow" htmlFor={name}>{label}{required ? " *" : ""}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="bg-transparent border-b border-[var(--color-ink)]/20 py-3 text-[15px] focus:outline-none focus:border-[var(--color-ink)] transition-colors"
      />
    </div>
  );
}
