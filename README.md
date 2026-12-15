# rezydent-kb

Static, UI-only Knowledge Base (PoC) for applying for the **EU Long-Term Resident Permit in Poland** (*Zezwolenie na pobyt rezydenta długoterminowego UE*), built for **GitHub Pages**.

## Stack

- **React 19** + **TypeScript**
- **Vite 6** + **Tailwind CSS v4**
- **React Router** (`HashRouter` for zero-config GitHub Pages routing)
- **i18next** + **react-i18next** (starts in Russian `ru`, with `en` UI-shell demo and ready for `pl`/`uk`)
- **Vitest 3** + **React Testing Library**
- **gh-pages** for single-command deployment

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start local Vite dev server
- `npm run test` — run Vitest test suite once
- `npm run test:watch` — run Vitest in watch mode
- `npm run build` — TypeScript check (`tsc -b`) and production build to `dist/`
- `npm run preview` — preview the production build locally
- `npm run deploy` — build and publish `dist/` to the `gh-pages` branch

## Privacy & Freshness Policy

- Raw chat exports (`rezydent_unia_dump/`) are excluded via `.gitignore` and never committed or bundled.
- No Telegram links, message IDs, or user identifiers are included in the application.
- Guidance targets current **2025–2026** Polish regulations; superseded pre-2025 practices are explicitly flagged or excluded.
