# IBC Amendment Act 2026 — Interactive Explorer

> **Live site:** https://pramitliam.github.io/ibc-amendment-explorer/

An AI-assisted, experimental learning resource for the **Insolvency and Bankruptcy Code (Amendment) Act, 2026** (Act 6 of 2026) and the Ministry of Corporate Affairs notification **S.O. 2625(E)** dated 22 May 2026 (commencement: 26 May 2026).

Static single-page React app. No backend, no auth, no analytics, no ads, no lead capture.

> **AI-generated, experimental, educational.** Content on this site was drafted with AI assistance to make the Amendment Act accessible to a wider audience. It is experimental, may contain errors, and is not legal advice. Always validate against the gazette PDF, the IBBI regulations and the consolidated IBC on India Code before acting. Consult qualified counsel for any specific matter.

## What is on this site

| Route | Purpose |
|-------|---------|
| `/` | Home page — editorial hero with live diff teaser, AI/experimental callout, three featured changes, coverage status, and the feedback panel. |
| `/tour` | Three-step guided tour — role, then process focus, then a curated module path. |
| `/map` | At-a-glance map — themes as tiles, with `N of M sections live` and live/deferred filters. |
| `/timeline` | Milestones from Bill to commencement, with what is still awaited. |
| `/explorer` | Provision-by-provision cards. Theme / status filters and free-text search. |
| `/explorer/:sectionId` | Provision card detail — before/after diff, why-it-matters, primary sources, go-deeper links, cross-refs, per-card feedback link. |
| `/sources` | Filterable source table; opens the standalone compendium document. |
| `/about` | Methodology, coverage status, AI disclaimer, full disclaimers, contribute corrections via feedback. |

## Content scope

**67 provision cards** covering every amended IBC section. **54 cards** (52 live + 2 partial) are fully populated with diffs, plain-English summaries, role-tagged practitioner notes, primary sources and curated go-deeper links. **13 cards** for deferred provisions remain stubs (clearly flagged) and will be populated progressively as MCA notifies those provisions into force.

## Local setup

Requires Node 18+ (Node 24 tested).

```bash
cd ibc-amendment-explorer
npm install
npm run dev
```

The dev server runs on `http://localhost:5173`. The app uses HashRouter, so deep links work without server-side routing.

## Deploy to GitHub Pages

```bash
npm run deploy
```

The `deploy` script builds the project and pushes the `dist/` directory to the `gh-pages` branch via the `gh-pages` package. One-time setup:

1. Push the project to the `main` branch of a GitHub repository.
2. `npm run deploy` — pushes the built output to `gh-pages`.
3. In the repository **Settings → Pages**, set **Source: Deploy from a branch**, **Branch: gh-pages / (root)**, save.
4. The site goes live at `https://<username>.github.io/<repo-name>/` within ~30-60 seconds.

The `vite.config.ts` uses `base: "./"` so the build works under any sub-path without further configuration.

## Repository layout

```
ibc-amendment-explorer/
├── public/
│   ├── IBC-Compendium.md       # Served standalone; opened in new tab from Sources
│   └── favicon.svg
├── src/
│   ├── routes/                 # Home, Tour, Map, Timeline, Explorer, ProvisionDetail, Sources, About
│   ├── components/             # Layout, DiffView, ProvisionCard, ThemeTile, StatusChip, RoleChip, Disclaimer, Feedback
│   ├── data/                   # provisions.ts, themes.ts, roles.ts, sources.ts, timeline.ts, siteConfig.ts
│   └── lib/                    # types.ts, diff.ts (word-level LCS), search.ts (Fuse.js)
├── IBC-Compendium.md           # Canonical compendium document
├── README.md
├── CHANGELOG.md
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Contribute corrections

The fastest route is the feedback button at the foot of any provision card, or the feedback panel on the home page and About page. The mailto: link captures the page and provision context, opens a pre-filled email, and goes to `pramit.mohanty@gmail.com`. Alternatively, [open a GitHub issue](https://github.com/pramitliam/ibc-amendment-explorer/issues/new).

When editing cards directly, follow the schema in `src/lib/types.ts` and the worked examples in `src/data/provisions.ts` — author the body, set `populated: true`, link the primary sources, and add 2-4 go-deeper links from the existing compendium.

## Disclaimers (verbatim from the site)

1. **AI-generated, experimental, educational.** Content drafted with AI assistance. May contain errors, may be out of date, is not legal advice, and does not create a lawyer–client relationship. Always validate against the gazette PDF, the IBBI regulations and the consolidated IBC on India Code before acting. Consult qualified counsel for any specific matter.
2. **Built on the work of others.** Every 'go deeper' link points to publicly available material. Credit and traffic should flow to the original publishers.
3. **Non-commercial.** Free educational resource. No advertising, no lead capture, no analytics, no tracking.
4. **Respect for rights.** Publishers who would like their work removed, repositioned or relabelled can get in touch via the feedback link.
5. **Currency.** Content current to 26 May 2026. The Code, the Amendment Act and the IBBI regulations will continue to evolve; always check MCA, IBBI and India Code before acting.
6. **Coverage.** Cards for the live and partial provisions of the Amendment Act have been populated. Cards for the deferred provisions remain as stubs and will be filled in as those provisions are notified into force.
