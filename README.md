# Portfolio — Dishaun Codjoe

Project portfolio for [dishauncodjoe.com](https://dishauncodjoe.com). Each completed
site lives on its own branch with its own brand, source, and README. This `main`
branch is a lightweight index — no application code lives here.

## Projects

| # | Project | Brand | Branch | Stack | Status |
|---|---------|-------|--------|-------|--------|
| 01 | Digital Marketing Agency | **Pluto** | [`pluto`](https://github.com/masterdishaun/portfolio/tree/pluto) | Next.js 16 · TypeScript · Tailwind v4 | Shipped |
| 02 | UK Law Firm | **Luxton Solicitors** | [`luxton-solicitors`](https://github.com/masterdishaun/portfolio/tree/luxton-solicitors) | Next.js 16 · React 19 · TypeScript · Tailwind v4 · Framer Motion 12 | Shipped |
| 03 | Dental Practice Website Preview | **Dagenham Dental Practice** | [`dagenham-dental-preview`](https://github.com/masterdishaun/portfolio/tree/dagenham-dental-preview) | Vite · React 19 · TypeScript · Tailwind CSS · Framer Motion | Preview |

## How this repo is organised

- `main` — this index. Updated each time a project is added.
- One branch per project (`pluto`, `<next-project>`, …). Each branch contains
  only that project's source at its root.
- Every project keeps its own brand identity, copy, and assets — nothing is
  shared across branches.

## Cloning a single project

```bash
# Full clone, then switch
git clone https://github.com/masterdishaun/portfolio.git
cd portfolio
git checkout pluto

# Or shallow, single-branch
git clone --single-branch --branch pluto https://github.com/masterdishaun/portfolio.git pluto
```

## Adding a new project

1. From `main`, create a new orphan branch named after the project:
   ```bash
   git checkout --orphan <project-slug>
   git rm -rf .
   # copy project source into the repo root
   git add .
   git commit -m "<project>: initial commit"
   git push -u origin <project-slug>
   ```
2. Switch back to `main` and add a row to the Projects table above.
3. Commit + push `main`.

---

© Dishaun Codjoe — [dishauncodjoe.com](https://dishauncodjoe.com)
