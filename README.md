# Luxton Solicitors

Bespoke, production-grade marketing website for **Luxton Solicitors**, a modern UK law firm.

## Stack

- Next.js 15 (App Router, React 19)
- TypeScript
- Tailwind CSS v4
- Lucide icons
- Custom scroll-reveal (IntersectionObserver)

## Design system

- **Palette**: ink `#0B1220`, parchment `#F6F1E8`, brass accent `#B08A4A`
- **Type**: Fraunces (serif display) + Inter (sans UI)
- **Motion**: `cubic-bezier(0.16, 1, 0.3, 1)` signature easing, reveal-on-scroll, magnetic hovers

## Run locally

```bash
pnpm install
pnpm dev
```

Visit `http://localhost:3000`.

## Pages

- `/` Home
- `/about`
- `/services` (practice-area directory)
- `/practice-areas/[slug]` (7 areas: family, corporate, property, employment, dispute-resolution, immigration, wills-probate)
- `/locations`
- `/contact`
- `/privacy`
- `/terms`
