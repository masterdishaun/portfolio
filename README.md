# Pluto — Digital Marketing Agency

Bespoke, production-grade portfolio for **Pluto**, a California digital marketing agency. Built on Next.js 14 (App Router), TypeScript, Tailwind CSS v4 and Framer Motion.

## Positioning

> Marketing that compounds.

Pluto is the senior partner for founders and marketing leaders who want durable growth — not rented attention.

## Stack

- Next.js 14 · React 18 · TypeScript
- Tailwind CSS v4 (CSS-first `@theme`)
- Framer Motion (used sparingly)
- Lucide icons
- Self-hosted Google Fonts via `next/font` (Fraunces · Inter Tight · JetBrains Mono)

## Getting started

```bash
pnpm install    # or npm / yarn
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

## Structure

```
app/
  layout.tsx          Global shell, fonts, nav, footer
  page.tsx            Home
  about/              Studio story
  services/           Capabilities
  work/               Case studies index + dynamic slug
  contact/            Enquiry form
  privacy/  terms/  accessibility/
components/           UI primitives + sections
lib/data.ts           Single source of truth for copy/data
app/globals.css       Design tokens, type system, utilities
```

## Design system

- **Palette:** ink `#0B0D17`, cream `#F5F1EA`, coral `#FF6A3D`, acid `#C8FF3E`.
- **Type:** Fraunces (display, opsz) / Inter Tight (UI) / JetBrains Mono (labels).
- **Rhythm:** `py-28 md:py-40`, `max-w-[1400px]`, gutters `px-6 md:px-10 lg:px-14`.
- **Motion:** single easing `cubic-bezier(0.16, 1, 0.3, 1)`.

## License

Bespoke client work. Not a template.
