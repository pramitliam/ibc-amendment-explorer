# Changelog

All notable changes to this site.

## [0.3.0] — 2026-05-26 (editorial refresh + feedback + initial deploy)

### Editorial home page
- Replaced the hero with a magazine-style layout: dual badges (black "Experimental · AI-assisted" + pink "Act 6 of 2026"), 4.25rem display H1 with pink "read the diff." kicker, large stat tiles (52 / 13 / 2 / 67), and a serif-styled live diff teaser showing actual s.30(2)(b)(ii) text with red strike-through deletions and green underline insertions.
- Added a "Three changes that matter most" featured-cards section (s.30, s.53, s.31) with prominent 01 / 02 / 03 numerals.
- Added a coverage status callout explaining the live-vs-deferred card status.

### AI / experimental disclaimers
- New prominent pink-bordered callout on the home page, About page, and at the foot of every provision detail card.
- Reworked the standalone Disclaimer component to lead with the AI / experimental notice.
- Footer text on every page now reminds readers to validate against primary law.

### Feedback mechanism
- New `src/data/siteConfig.ts` as single source of truth for contact email, GitHub repo URL and version label.
- New `FeedbackPanel` (pink-bordered card) on Home and About.
- New `FeedbackLink` (compact, used in footer and at the foot of each provision card).
- Mailto: links pre-fill subject with provision context, body with page URL plus a structured template, send to `pramit.mohanty@gmail.com`.
- GitHub Issues link (when `githubRepoUrl` is set) pre-fills the issue title and body too.

### About page rewrite
- Removed external references to the DPDP Beginner's Guide.
- Reframed as "experimental, AI-assisted, educational".
- Methodology section sharpened.
- "Contribute corrections" simplified to a single line pointing at the feedback panel — no clone / PR friction.
- Added coverage status note.

### Deploy plumbing
- `package.json` updated with `homepage` (`https://pramitliam.github.io/ibc-amendment-explorer/`), `repository` metadata and bumped to v0.3.0.
- `siteConfig.ts` `githubRepoUrl` set to the live repo URL so the GitHub Issues feedback path is active.
- README expanded with the live URL and the AI-experimental notice up front.

## [0.2.0] — 2026-05-26 (visual + content overhaul)

### Visual language
- Refactored visual layer to mirror the DPDP Beginner's Guide stylesheet exactly: pink accent (`#ec4899` / `#db2777` / `#fce7f3` / `#fff0f5`), warm canvas (`#fafaf7`), deep ink (`#0a0a0a`), warm border (`#e6e6e0`), cream tones (`#f5f5ed`).
- System font stack (replacing Inter).
- Plain-text top nav with black header underline (replacing pill buttons).
- Single hero card with pink radial gradient (replacing full-bleed home page).
- Quick-facts grid in the hero (live / deferred / partial / primary source).
- Disclaimer block inlined into the hero (replacing standalone block).
- Pink-CTA buttons with black text and shadow; ghost CTA with pink-tinted border.
- Step-pill stepper for the guided tour (cream / black-active / pink-done).
- Module-row pattern for the role-based path.
- Source rows with tier badges (binding pink-dark, T1 black, T2 light-pink, T3 grey).
- Pink eyebrow / large H1 / lead paragraph hierarchy used consistently on Home, Map, Timeline, Explorer, Sources, About.

### Legal-content corrections
- **Section 30** rewritten. The previous card framed the dissenting-FC floor as a 2026 introduction. It was not — the 2019 Amendment had already established the floor as 'not less than section 53 liquidation amount'. The 2026 Amendment recalibrates the floor to a 'lower of (a) liquidation value, or (b) resolution proceeds notionally distributed under section 53' formulation, codifying *India Resurgence Asset Reconstruction v Amit Metaliks* (SC, 13 Sept 2021). For secured FCs with high-collateral, this is a creditor-unfriendly tightening.
- **Section 31** sharpened. Distinguishes between the codification of *Ghanashyam Mishra v Edelweiss ARC* (SC, 13 Apr 2021), which was already binding, and the genuinely new licence-survival override in s.31(5) that overrides sector-statute termination grounds.
- **Section 52** clarified. Acknowledges the pre-2026 election framework and identifies the three new disciplines (14-day clock, 66% syndicate vote, cost-and-employee-dues contribution).
- **Section 53** framed against actual case law. Rainbow Papers partial reversal anchored to 6 Sept 2022; the 'secured only to extent of value' is identified as making express what *DBS Bank v Ruchi Soya* had already implied.
- **Section 66** acknowledges *Hindustan Construction* / NCLAT line on liquidator continuing RP-initiated actions; the new express liquidator-initiation standing is the substantive change.
- **Section 96** correctly frames *Dilip Jiwrajka v UOI* (SC Constitution Bench, 9 Nov 2023): the amendment codifies the scope-limitation holding, leaves the automatic-trigger holding undisturbed.

### Content authoring
- All 54 live + partial provision cards now fully populated. Each card carries: a corrected pre-2026 baseline (the 2019- or 2021-amended IBC where relevant), the 2026 amended text, a plain-English quick summary acknowledging the prior position, 2-5 role-tagged 'Why it matters' bullets, primary sources, and 2-3 'go deeper' links from the compendium.
- 13 deferred cards remain as stubs (clearly flagged) pending notification of the relevant provisions.

### Build
- Production build verified: 418 kB JS / 122 kB gzipped (up from 90 kB at v0.1.0 due to expanded card bodies); 27 kB CSS / 5 kB gzipped.

## [0.1.0] — 2026-05-26

Initial build, dated to the commencement of the notified provisions of the Insolvency and Bankruptcy Code (Amendment) Act, 2026.

### Added
- React 18 + TypeScript + Vite + Tailwind scaffold; HashRouter for GitHub Pages compatibility.
- Home page with the five-paragraph disclaimer block and CTAs into the tour and the explorer.
- Three-step guided tour: role, then optional process focus, then a curated module path.
- At-a-glance map covering 35 themes with live / deferred / partial status bands and live-only / deferred-only / all filters.
- Timeline with the seven canonical milestones (Bill, assent, gazette, S.O. 2625(E), 26 May commencement, IBBI regulation amendments awaited, deferred-provisions notifications awaited).
- Explorer with theme, status and free-text filters; Fuse.js-backed search across title, summary, and statutory text.
- Provision card detail view with inline word-level diff (red strike-through for deletions, green underline for insertions) and a side-by-side toggle.
- Sources page with category and tier multi-select filters and free-text search; standalone `IBC-Compendium.md` opened in a new tab.
- About page with methodology, contribution guide and full disclaimers.
- 71 provision cards covering every amended IBC section identified in the brief:
  - 10 anchor cards fully populated (ss.12A, 30, 31, 33, 35, 52, 53, 54, 66, 96).
  - 61 stub cards with accurate status, theme placement and cross-references; bodies flagged as pending for follow-up authoring.
- Curated compendium of approximately 35 sources across primary law, adjacent law, government and regulator, top Indian law firms, restructuring specialists, academic and civil society, legal press, and international firms; categories with no on-point material at build time documented in the "Documented gaps and caveats" footer.
- `gh-pages` deploy script.

### Reflects
- Insolvency and Bankruptcy Code (Amendment) Act, 2026 (Act 6 of 2026), Presidential assent 6 April 2026.
- MCA notification S.O. 2625(E) dated 22 May 2026 appointing 26 May 2026 as the date of commencement for the notified provisions.
- IBBI regulations (CIRP, Liquidation, Voluntary Liquidation, PPIRP) current as of 26 May 2026 — pending alignment with the 2026 Act.
