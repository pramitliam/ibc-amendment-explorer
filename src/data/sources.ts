import type { Source } from "../lib/types";

// Source compendium for the Sources page. The full annotated walkthrough
// lives in /IBC-Compendium.md — this is the structured copy that powers
// filters, search, and per-card "go deeper" links.

export const sources: Source[] = [
  // ---- Primary law -----------------------------------------------------
  {
    id: "ibc-principal",
    publisher: "India Code (consolidated)",
    title: "The Insolvency and Bankruptcy Code, 2016",
    date: "2016 (as amended)",
    url: "https://www.indiacode.nic.in/handle/123456789/2154",
    tier: "binding",
    category: "primary-law",
    value:
      "The statute itself — the consolidated, amendment-tracked text on India Code.",
  },
  {
    id: "act-6-2026-gazette",
    publisher: "Ministry of Law and Justice (Gazette)",
    title: "The Insolvency and Bankruptcy Code (Amendment) Act, 2026 — Act 6 of 2026",
    date: "6 Apr 2026 (assent)",
    url: "https://ibbi.gov.in/uploads/legalframwork/2026-04-07-115842-i5nsk-7ed69ef2a4d23a8b0d472cc0fcd55e79.pdf",
    tier: "binding",
    category: "primary-law",
    value:
      "The Amendment Act as published. IBBI's mirror of the gazette PDF.",
  },
  {
    id: "mca-commencement",
    publisher: "Ministry of Corporate Affairs",
    title: "Notification S.O. 2625(E) — appointing 26 May 2026 as commencement",
    date: "22 May 2026",
    url: "https://www.mca.gov.in/content/mca/global/en/acts-rules/ebooks/notifications.html",
    tier: "binding",
    category: "primary-law",
    value:
      "Operative commencement notification. Lists the notified provisions; everything else awaits separate notification.",
  },
  {
    id: "ibc-bill-107f-2025",
    publisher: "Lok Sabha / PRS Legislative Research",
    title: "The Insolvency and Bankruptcy Code (Amendment) Bill, 2025 (Bill 107-F)",
    date: "2025",
    url: "https://prsindia.org/billtrack",
    tier: "tier-1",
    category: "primary-law",
    value:
      "Bill text and Statement of Objects and Reasons — the legislative-intent anchor for interpretive arguments.",
  },
  {
    id: "ibbi-cirp-regs",
    publisher: "IBBI",
    title: "IBBI (Insolvency Resolution Process for Corporate Persons) Regulations, 2016",
    date: "current",
    url: "https://ibbi.gov.in/legal-framework/regulations",
    tier: "binding",
    category: "primary-law",
    value:
      "Operative regulations governing CIRP — pending alignment with the 2026 amendments.",
  },
  {
    id: "ibbi-liquidation-regs",
    publisher: "IBBI",
    title: "IBBI (Liquidation Process) Regulations, 2016",
    date: "current",
    url: "https://ibbi.gov.in/legal-framework/regulations",
    tier: "binding",
    category: "primary-law",
    value:
      "Liquidation procedure detail — to be re-issued post the s.35/52/53/54 changes.",
  },
  {
    id: "ibbi-vl-regs",
    publisher: "IBBI",
    title: "IBBI (Voluntary Liquidation Process) Regulations, 2017",
    date: "current",
    url: "https://ibbi.gov.in/legal-framework/regulations",
    tier: "binding",
    category: "primary-law",
    value:
      "Voluntary liquidation framework — to be re-aligned with new s.59 and 59A reversal.",
  },
  {
    id: "ibbi-ppirp-regs",
    publisher: "IBBI",
    title: "IBBI (Pre-Packaged Insolvency Resolution Process) Regulations, 2021",
    date: "current",
    url: "https://ibbi.gov.in/legal-framework/regulations",
    tier: "binding",
    category: "primary-law",
    value:
      "PPIRP regulations — adjusted thresholds and process changes flow into here.",
  },
  {
    id: "ibbi-pg-regs",
    publisher: "IBBI",
    title:
      "IBBI (Insolvency Resolution Process for Personal Guarantors to Corporate Debtors) Regulations, 2019",
    date: "current",
    url: "https://ibbi.gov.in/legal-framework/regulations",
    tier: "binding",
    category: "primary-law",
    value:
      "Personal guarantor framework — interacts with the s.96/99 amendments.",
  },

  // ---- Adjacent law ----------------------------------------------------
  {
    id: "companies-act-2013",
    publisher: "Ministry of Corporate Affairs",
    title: "The Companies Act, 2013",
    date: "2013 (as amended)",
    url: "https://www.indiacode.nic.in/handle/123456789/2114",
    tier: "binding",
    category: "adjacent-law",
    value:
      "Cross-referenced in ss.3 and 59A. Read together with the amended definition of 'company'.",
  },
  {
    id: "sarfaesi",
    publisher: "Ministry of Finance",
    title: "Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002",
    date: "2002 (as amended)",
    url: "https://www.indiacode.nic.in/handle/123456789/2006",
    tier: "binding",
    category: "adjacent-law",
    value:
      "Relevant to the new s.28A pathway (guarantor assets) and secured-creditor election under s.52.",
  },
  {
    id: "rbi-pf-2019",
    publisher: "RBI",
    title: "Prudential Framework for Resolution of Stressed Assets",
    date: "7 Jun 2019",
    url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11580",
    tier: "binding",
    category: "adjacent-law",
    value:
      "Anchors lender-side restructuring discipline; informs how CIIRP and CIRP coexist in practice.",
  },
  {
    id: "contract-act-1872",
    publisher: "Government of India",
    title: "The Indian Contract Act, 1872 — Chapter VIII (Guarantee)",
    date: "1872",
    url: "https://www.indiacode.nic.in/handle/123456789/2187",
    tier: "binding",
    category: "adjacent-law",
    value:
      "Foundational guarantee law; baseline against which the s.14 moratorium expansion is read.",
  },
  {
    id: "limitation-act-1963",
    publisher: "Government of India",
    title: "The Limitation Act, 1963",
    date: "1963",
    url: "https://www.indiacode.nic.in/handle/123456789/1565",
    tier: "binding",
    category: "adjacent-law",
    value:
      "Anchors the 'initiation date' concept now embedded in the amended s.5.",
  },

  // ---- Government & regulator -----------------------------------------
  {
    id: "ibbi-newsletters",
    publisher: "IBBI",
    title: "IBBI Quarterly Newsletters",
    date: "ongoing",
    url: "https://ibbi.gov.in/publication/newsletter",
    tier: "tier-1",
    category: "government-regulator",
    value:
      "Quarterly statistical and policy snapshots — useful for empirics on outcomes the amendment is trying to fix.",
  },
  {
    id: "ilc-reports",
    publisher: "Insolvency Law Committee (MCA)",
    title: "Insolvency Law Committee Reports (2018, 2020, 2022)",
    date: "2018-2022",
    url: "https://ibbi.gov.in/legal-framework/reports",
    tier: "tier-1",
    category: "government-regulator",
    value:
      "Successive policy recommendations that fed into the 2026 Amendment Act. Essential interpretive context.",
  },
  {
    id: "ibbi-annual-report",
    publisher: "IBBI",
    title: "IBBI Annual Reports",
    date: "annual",
    url: "https://ibbi.gov.in/publication/annual-report",
    tier: "tier-1",
    category: "government-regulator",
    value:
      "Authoritative annual statement of CIRP / liquidation / PPIRP outcomes — useful for grounding 'why-it-matters' bullets.",
  },
  {
    id: "prs-ibc-tracker",
    publisher: "PRS Legislative Research",
    title: "PRS Bill Track — IBC (Amendment) Bill, 2025",
    date: "2025-26",
    url: "https://prsindia.org/billtrack",
    tier: "tier-1",
    category: "government-regulator",
    value:
      "Independent legislative tracker with parliamentary debates summary.",
  },

  // ---- Indian law firms -----------------------------------------------
  {
    id: "cyril-shroff-alert",
    publisher: "Cyril Amarchand Mangaldas",
    title: "Client Alert — The Insolvency and Bankruptcy Code (Amendment) Act, 2026",
    date: "7 Apr 2026",
    url: "https://www.cyrilshroff.com/wp-content/uploads/2026/04/Client-Alert-The-Insolvency-and-Bankruptcy-Code-Amendment-Act-2026.pdf",
    tier: "tier-1",
    category: "indian-law-firms",
    value:
      "Flagship explainer at enactment — comprehensive walkthrough of every notified change.",
  },
  {
    id: "azb-ibc-2",
    publisher: "AZB & Partners",
    title: "IBC 2.0: Major Reforms to Insolvency and Bankruptcy Code",
    date: "Apr 2026",
    url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
    tier: "tier-1",
    category: "indian-law-firms",
    value:
      "Particularly strong on Section 7 (Vidarbha override), the dissenting FC floor, and CIIRP architecture.",
  },
  {
    id: "shardul-amarchand-bill",
    publisher: "Shardul Amarchand Mangaldas",
    title: "The Insolvency and Bankruptcy Code (Amendment) Bill, 2026",
    date: "Q1 2026",
    url: "https://www.amsshardul.com/insight/the-insolvency-and-bankruptcy-code-amendment-bill-2026/",
    tier: "tier-1",
    category: "indian-law-firms",
    value:
      "Early-stage Bill walkthrough; useful for legislative-intent arguments now that the Act is in force.",
  },
  {
    id: "ibclaw-clausewise",
    publisher: "IBC Laws",
    title: "Insolvency and Bankruptcy Code (Amendment) Act, 2026 — Clause-wise Summary",
    date: "Apr 2026",
    url: "https://ibclaw.in/president-assents-to-insolvency-and-bankruptcy-code-amendment-act-2026/",
    tier: "tier-2",
    category: "indian-law-firms",
    value:
      "Clause-by-clause table — the easiest way to scan the entire Act after the gazette PDF itself.",
  },
  {
    id: "psa-resetting",
    publisher: "PSA Legal Counsellors",
    title: "Resetting the Clock — Insolvency and Bankruptcy Code (Amendment) Act, 2026",
    date: "Apr 2026",
    url: "https://psalegal.com/resetting-the-clock-insolvency-and-bankruptcy-code-amendment-act-2026/",
    tier: "tier-2",
    category: "indian-law-firms",
    value:
      "Practical lens on the new timelines (s.54 dissolution cap, s.12A withdrawal window).",
  },
  {
    id: "mhco-update",
    publisher: "MHCO Law",
    title: "IBC Amendment Act 2026: Key Changes & Insolvency Reforms",
    date: "Apr 2026",
    url: "https://www.mhcolaw.com/updates/the-insolvency-and-bankruptcy-code-amendment-act-2026/212",
    tier: "tier-2",
    category: "indian-law-firms",
    value:
      "Mid-sized firm view; covers the same ground without the depth, but well structured.",
  },
  {
    id: "indialaw-2026",
    publisher: "India Law LLP",
    title: "The Insolvency and Bankruptcy Code (Amendment) Act, 2026: A Significant Shift",
    date: "Apr 2026",
    url: "https://www.indialaw.in/blog/insolvency-bankruptcy/ibc-amendment-act-2026/",
    tier: "tier-2",
    category: "indian-law-firms",
    value:
      "Concise overview — good handout-style summary.",
  },

  // ---- Big Four & restructuring specialists ---------------------------
  {
    id: "vinodkothari-deck",
    publisher: "Vinod Kothari Consultants",
    title: "IBC (Amendment) Bill, 2026 — Slide Deck",
    date: "Apr 2026",
    url: "https://vinodkothari.com/wp-content/uploads/2026/04/IBC-Amendment-Bill-2026.pptx.pdf",
    tier: "tier-2",
    category: "big-four",
    value:
      "Visual walkthrough; helpful for orientation sessions and training material.",
  },

  // ---- Academic, civil society & think tanks --------------------------
  {
    id: "vidhi-2026",
    publisher: "Vidhi Centre for Legal Policy",
    title: "Vidhi insolvency publications",
    date: "ongoing",
    url: "https://vidhilegalpolicy.in/research/",
    tier: "tier-1",
    category: "academic-civil-society",
    value:
      "Steady stream of policy analysis on IBC — used for empirical grounding and reform critique.",
  },

  // ---- Legal press & named experts ------------------------------------
  {
    id: "barandbench-part1",
    publisher: "Bar and Bench",
    title: "IBC Amendment Act 2026: Architecture of a new insolvency order [Part I]",
    date: "Apr 2026",
    url: "https://www.barandbench.com/view-point/ibc-amendment-act-2026-architecture-of-a-new-insolvency-order-what-changes-and-how-to-structure-around-it-part-i",
    tier: "tier-1",
    category: "legal-press-experts",
    value:
      "Sumant Batra-style architectural read — frames the Act as a structural rewrite, not patchwork.",
  },
  {
    id: "barandbench-part2",
    publisher: "Bar and Bench",
    title: "IBC Amendment Act 2026: Architecture of a new insolvency order [Part II]",
    date: "Apr 2026",
    url: "https://www.barandbench.com/view-point/the-ibc-amendment-act-2026the-architecture-of-a-new-insolvency-order-what-changes-and-how-to-structure-around-it-part-ii",
    tier: "tier-1",
    category: "legal-press-experts",
    value:
      "Second part — focuses on the operational consequences for CoCs and RPs.",
  },
  {
    id: "livelaw-comprehensive",
    publisher: "LiveLaw",
    title: "IBC (Amendment) Act, 2026 — Comprehensive Analysis",
    date: "Apr 2026",
    url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
    tier: "tier-1",
    category: "legal-press-experts",
    value:
      "The most useful single-page tour of the Act for non-specialist readers.",
  },
  {
    id: "scconline-explained",
    publisher: "SCC Times",
    title: "From Withdrawal to Creditor Control — IBC Amendment Act 2026 Explained",
    date: "7 Apr 2026",
    url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
    tier: "tier-1",
    category: "legal-press-experts",
    value:
      "SCC editorial team analysis — strong on s.12A withdrawal and CIIRP framing.",
  },
  {
    id: "barandbench-highlights",
    publisher: "Bar and Bench",
    title: "Withdrawal of CIRP, expansion of CoC role and more: Highlights of IBC Amendment Act 2026",
    date: "Apr 2026",
    url: "https://www.barandbench.com/news/law-policy/withdrawal-of-cirp-expansion-of-coc-role-and-more-highlights-of-ibc-amendment-act-2026",
    tier: "tier-2",
    category: "legal-press-experts",
    value:
      "Quick highlights piece — good for a five-minute orientation.",
  },
  {
    id: "taxguru-act",
    publisher: "TaxGuru",
    title: "Insolvency and Bankruptcy Code (Amendment) Act, 2026",
    date: "Apr 2026",
    url: "https://taxguru.in/corporate-law/insolvency-bankruptcy-code-amendment-act-2026.html",
    tier: "tier-2",
    category: "legal-press-experts",
    value:
      "Plain-English summary; useful for cross-checking your read of a particular provision.",
  },
  {
    id: "conventus-2026",
    publisher: "Conventus Law",
    title: "IBC (Amendment) Act, 2026: Key Changes Reshaping Insolvency Framework",
    date: "Apr 2026",
    url: "https://conventuslaw.com/report/insolvency-and-bankruptcy-code-amendment-act-2026-key-changes-reshaping-insolvency-framework-in-india/",
    tier: "tier-2",
    category: "legal-press-experts",
    value:
      "MNC-facing summary; particularly useful for foreign lenders mapping the changes.",
  },
  {
    id: "lexology-bill",
    publisher: "Lexology",
    title: "The Insolvency and Bankruptcy Code (Amendment Bill), 2026",
    date: "2026",
    url: "https://www.lexology.com/library/detail.aspx?g=0bc0e61e-9d4c-4cc3-a9d3-20422aa8f24f",
    tier: "tier-2",
    category: "legal-press-experts",
    value:
      "Aggregated firm content; useful as a starting point if Lexology subscription is available.",
  },

  // ---- International firms --------------------------------------------
  // None of the major international firms have published on-point material
  // surfaced at build time. This category is intentionally empty — see the
  // 'Documented gaps and caveats' section of /IBC-Compendium.md.
];
