# Paven S. — Developer Portfolio

Editorial developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, statically exported and deployed to GitHub Pages at `https://paven13.github.io`.

## Palette

Strictly built using three colors and their opacity variations:
- **Charcoal Black** — `#242321`
- **Earth Brown** — `#76543B`
- **Burnt Amber** — `#C47A36`

## Pages

- `/` — Editorial Home (Hero with scroll-reactive portrait, About, Skills, Featured Projects, Contact)
- `/projects` — Filterable Selected Works / Projects archive
- `/projects/[slug]` — Dedicated project case-study pages for verified GitHub repositories

## Development

```bash
npm install
npm run dev
```

## Static Export

```bash
npm run export:pages
```

Static files are built into `out/` and synced to the repository root via `scripts/sync-pages.mjs` for GitHub Pages deployment.
