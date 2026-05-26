import type { Provision } from "../lib/types";

// -----------------------------------------------------------------------
// Provision deck for the IBC (Amendment) Act, 2026.
//
// Every amended IBC section identified in the brief has a card. Anchor
// cards (populated: true) carry the full diff text, plain-English
// summary, why-it-matters bullets, primary sources and go-deeper links.
// Stub cards (populated: false) carry status, theme placement and
// cross-references but flag their bodies as pending so the explorer
// renders honestly until they are filled.
//
// Statutory "before" text is the principal IBC as amended through 2021.
// Statutory "after" text reflects the IBC (Amendment) Act, 2026 — for
// the anchor cards this has been distilled from the gazette PDF, the
// Cyril Amarchand / AZB / LiveLaw walkthroughs and the SCC editorial
// analysis. The diff highlights the textual delta the practitioner
// reader will care about; it is not a substitute for reading the
// gazette itself, which is linked from every card.
// -----------------------------------------------------------------------

const primaryGazette = {
  label: "Amendment Act 2026 — Gazette PDF",
  url: "https://ibbi.gov.in/uploads/legalframwork/2026-04-07-115842-i5nsk-7ed69ef2a4d23a8b0d472cc0fcd55e79.pdf",
};
const primaryIbc = {
  label: "Principal IBC, 2016 (India Code)",
  url: "https://www.indiacode.nic.in/handle/123456789/2154",
};
const primaryCommencement = {
  label: "MCA Notification S.O. 2625(E) (22 May 2026)",
  url: "https://www.mca.gov.in/content/mca/global/en/acts-rules/ebooks/notifications.html",
};
const primaryCirpRegs = {
  label: "IBBI (CIRP) Regulations, 2016",
  url: "https://ibbi.gov.in/legal-framework/regulations",
};
const primaryLiquidationRegs = {
  label: "IBBI (Liquidation Process) Regulations, 2016",
  url: "https://ibbi.gov.in/legal-framework/regulations",
};
const primaryPpirpRegs = {
  label: "IBBI (PPIRP) Regulations, 2021",
  url: "https://ibbi.gov.in/legal-framework/regulations",
};

// Convenience constructor for stub cards.
const stub = (p: Omit<Provision, "populated" | "prior" | "amended" | "whyItMatters" | "primarySources" | "quickSummary"> & {
  prior?: string;
  amended?: string;
  whyItMatters?: Provision["whyItMatters"];
  primarySources?: Provision["primarySources"];
  quickSummary?: string;
}): Provision => ({
  ...p,
  prior:
    p.prior ??
    "[Pending — the prior text of this provision has not yet been authored. See the principal IBC, 2016 linked under sources.]",
  amended:
    p.amended ??
    "[Pending — the amended text will be authored from the gazette PDF in a follow-up pass.]",
  quickSummary:
    p.quickSummary ??
    "This card is a stub. The Amendment Act 2026 changes this provision; the body of the card has not yet been authored. Status, theme placement and cross-references are accurate.",
  whyItMatters:
    p.whyItMatters ?? [
      {
        text: "Card body is pending. Refer to the Amendment Act gazette PDF for the operative text.",
        roles: [],
      },
    ],
  primarySources:
    p.primarySources ?? [primaryGazette, primaryIbc, primaryCommencement],
  populated: false,
});

export const provisions: Provision[] = [
  // =====================================================================
  // ANCHOR CARDS — fully populated
  // =====================================================================

  // ---------- s.12A ---------------------------------------------------
  {
    id: "s-12A",
    ibcSection: "Section 12A, IBC 2016",
    ibcSectionShort: "s.12A",
    amendmentActSection: "S.8 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Substitution",
    oneLine:
      "Withdrawal of the CIRP application is now barred after invitation of resolution plans.",
    quickSummary:
      "The 2019 90% CoC withdrawal pathway is retained, but with a hard backstop: once the RP has issued the invitation for prospective resolution applicants, withdrawal is off the table. The change closes off the practice of late-stage withdrawals timed against unfavourable plans, and forces settlement conversations to happen before bidder time and CoC effort is committed.",
    prior:
      "The Adjudicating Authority may allow the withdrawal of an application admitted under section 7 or section 9 or section 10, on an application made by the applicant with the approval of ninety per cent voting share of the committee of creditors, in such manner as may be specified.",
    amended:
      "The Adjudicating Authority may allow the withdrawal of an application admitted under section 7 or section 9 or section 10, on an application made by the applicant with the approval of ninety per cent voting share of the committee of creditors, in such manner as may be specified: Provided that no such application for withdrawal shall be entertained after the resolution professional has issued the invitation for expression of interest under the regulations.",
    whyItMatters: [
      {
        text: "Settlement leverage shifts to the pre-EoI window. Promoters who want a 12A exit must move early — once bidders are in the room, the door closes.",
        roles: ["rp", "coc-member", "advisor"],
      },
      {
        text: "RPs should publish the EoI timeline transparently in the public announcement so the 12A cut-off is unambiguous on a later challenge.",
        roles: ["rp"],
      },
      {
        text: "CoC members should expect more pre-EoI settlement proposals and pre-package the 90% voting timeline accordingly.",
        roles: ["coc-member"],
      },
      {
        text: "Operational creditors lose a post-EoI bargaining lever, but gain certainty that an admitted case will see plan competition.",
        roles: ["operational-creditor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 walkthrough (s.12A section)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis (withdrawal)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
      {
        label: "SCC Online — From Withdrawal to Creditor Control",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-7", "s-30", "s-33"],
    themes: ["withdrawal-moratorium"],
    populated: true,
  },

  // ---------- s.30 ----------------------------------------------------
  {
    id: "s-30",
    ibcSection: "Section 30, IBC 2016",
    ibcSectionShort: "s.30",
    amendmentActSection: "S.18 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Dissenting financial creditor floor recalibrated to the lower of liquidation value or notional s.53 distribution of resolution proceeds.",
    quickSummary:
      "The 2019 Amendment had already introduced a floor for dissenting financial creditors — 'not less than' their share under section 53 in liquidation. The 2026 Amendment replaces that single-leg floor with a 'lower of' formulation: the dissenting FC entitlement is the lower of (a) what they would receive under section 53 in a liquidation, or (b) what they would receive if the resolution proceeds were notionally distributed under the section 53 waterfall. This codifies the Supreme Court's holding in India Resurgence Asset Reconstruction v Amit Metaliks Ltd. (2021), which had already held that a dissenting FC cannot insist on the full value of its security interest. For secured FCs with high-value collateral, this is a creditor-unfriendly tightening of the floor, not an introduction of one. The asymmetry with operational creditors — who continue to be entitled to the 'higher of' the two figures — is deliberately preserved.",
    prior:
      "a resolution plan shall provide for— ... (b) the payment of debts of operational creditors in such manner as may be specified by the Board which shall not be less than— (i) the amount to be paid to such creditors in the event of a liquidation of the corporate debtor under section 53; or (ii) the amount that would have been paid to such creditors, if the amount to be distributed under the resolution plan had been distributed in accordance with the order of priority in sub-section (1) of section 53, whichever is higher, and provides for the payment of debts of financial creditors, who do not vote in favour of the resolution plan, in such manner as may be specified by the Board, which shall not be less than the amount to be paid to such creditors in accordance with sub-section (1) of section 53 of the Code in the event of a liquidation of the corporate debtor.",
    amended:
      "a resolution plan shall provide for— ... (b) the payment of debts of operational creditors in such manner as may be specified by the Board which shall not be less than— (i) the amount to be paid to such creditors in the event of a liquidation of the corporate debtor under section 53; or (ii) the amount that would have been paid to such creditors, if the amount to be distributed under the resolution plan had been distributed in accordance with the order of priority in sub-section (1) of section 53, whichever is higher, and provides for the payment of debts of financial creditors, who do not vote in favour of the resolution plan, in such manner as may be specified by the Board, which shall not be less than the lower of— (i) the amount to be paid to such creditors in accordance with sub-section (1) of section 53 in the event of a liquidation of the corporate debtor; or (ii) the amount that would have been payable to such creditors if the amount to be distributed under the resolution plan had been distributed in accordance with the order of priority in sub-section (1) of section 53.",
    whyItMatters: [
      {
        text: "Read the change as a cap, not a floor introduction. Pre-2026, the dissenting-FC floor was already the section 53 liquidation share — for a secured FC, that often meant a meaningful slice of realised security value. The 'lower of' formulation now allows the resolution-distributed-per-waterfall figure to become controlling where it is the smaller of the two, which it often will be for secured FCs with high-value collateral.",
        roles: ["coc-member", "advisor", "resolution-applicant"],
      },
      {
        text: "Codifies India Resurgence Asset Reconstruction v Amit Metaliks Ltd. (SC, 13 Sept 2021): the Court held that a dissenting FC cannot insist on the full value of its security interest as its floor, and that the section 53 framework is the controlling reference. The 'lower of' formulation now anchors that holding in statute.",
        roles: ["advisor"],
      },
      {
        text: "Asymmetry with operational creditors preserved. OCs remain entitled to the 'higher of' the two figures under the unchanged s.30(2)(b)(i)–(ii). Dissenting FCs and OCs are deliberately treated under opposite framings — reflecting the policy view that creditors who engage with the CoC should be rewarded relative to those who dissent.",
        roles: ["advisor", "coc-member"],
      },
      {
        text: "Resolution applicants get a tighter and more predictable price point for the dissenting-FC tranche. The CoC's commercial-wisdom protection (Essar Steel, 2019) on the distribution above the floor remains undisturbed; the floor itself just got crisper and smaller.",
        roles: ["resolution-applicant", "rp"],
      },
      {
        text: "Run both legs of the calculation in the plan-evaluation pack. Show: (i) liquidation share under section 53; (ii) resolution-proceeds notionally distributed under section 53; and (iii) the controlling lower-of-the-two figure for each dissenting FC. Without this, a dissent-prone CoC member cannot reconcile their tabled offer against the statutory floor.",
        roles: ["rp", "advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 walkthrough (dissenting FC floor)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "Bar & Bench — Architecture of a new insolvency order (Part II)",
        url: "https://www.barandbench.com/view-point/the-ibc-amendment-act-2026the-architecture-of-a-new-insolvency-order-what-changes-and-how-to-structure-around-it-part-ii",
      },
      {
        label: "LiveLaw — Comprehensive Analysis (resolution plan)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
    ],
    crossRefs: ["s-31", "s-53", "s-30-dissenting-fc"],
    themes: ["resolution-plan"],
    populated: true,
  },

  // ---------- s.31 ----------------------------------------------------
  {
    id: "s-31",
    ibcSection: "Section 31, IBC 2016",
    ibcSectionShort: "s.31",
    amendmentActSection: "S.19 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Clean-slate principle codified; CCI clearance can follow CoC approval; bifurcated NCLT approval available.",
    quickSummary:
      "Section 31 is amended on three fronts. First, sub-section (6) codifies Ghanashyam Mishra v. Edelweiss ARC (SC, 13 Apr 2021), which had already held that on plan approval all prior claims not part of the approved plan stand extinguished — the principle is now express in the statute, eliminating residual interpretive room. Second, sub-section (5) puts beyond doubt that licences, permits and grants associated with the corporate debtor survive plan approval — overruling the contrary line of sector-specific decisions that had allowed regulators to terminate licences on legacy-default grounds (telecom spectrum, mining concessions, environmental clearances). Third, two procedural innovations: the AA may approve plan implementation first and finalise the manner of distribution within 30 days thereafter; and the CCI may be approached prior to NCLT submission rather than prior to CoC approval.",
    prior:
      "If the Adjudicating Authority is satisfied that the resolution plan as approved by the committee of creditors under sub-section (4) of section 30 meets the requirements as referred to in sub-section (2) of section 30, it shall by order approve the resolution plan which shall be binding on the corporate debtor and its employees, members, creditors, including the Central Government, any State Government or any local authority to whom a debt in respect of the payment of dues arising under any law for the time being in force, such as authorities to whom statutory dues are owed, guarantors and other stakeholders involved in the resolution plan.",
    amended:
      "If the Adjudicating Authority is satisfied that the resolution plan as approved by the committee of creditors under sub-section (4) of section 30 meets the requirements as referred to in sub-section (2) of section 30, it shall by order approve the resolution plan which shall be binding on the corporate debtor and its employees, members, creditors, including the Central Government, any State Government or any local authority to whom a debt in respect of the payment of dues arising under any law for the time being in force is owed, guarantors and other stakeholders involved in the resolution plan, and upon such approval all claims against the corporate debtor and its assets which are not part of the approved resolution plan shall stand extinguished, and any licence, permit, registration, quota, concession, clearance or similar grant or right that the corporate debtor is entitled to under any law for the time being in force shall not be suspended or terminated on the ground of insolvency. The Adjudicating Authority may, where the manner of distribution is yet to be finalised, first approve the implementation of the resolution plan and the manner of distribution shall be finalised and approved within thirty days of such order.",
    whyItMatters: [
      {
        text: "Ghanashyam Mishra was already binding law since April 2021. The 2026 codification matters because it converts a Supreme Court holding — vulnerable to distinguishing in lower forums — into an express statutory mandate. Successful resolution applicants take a clean slate; reopening of pre-plan claims by any class of creditor or authority is now barred in terms.",
        roles: ["resolution-applicant", "advisor"],
      },
      {
        text: "The licence-survival clause is the more substantive change. Pre-2026, sector regulators retained discretion under their own statutes to terminate licences and permits for legacy default. Section 31(5) now overrides those statute-specific grounds for as long as the trigger is insolvency. The skirmishes that played out in telecom-spectrum, mining-concession and environmental-clearance contexts should now be largely settled.",
        roles: ["resolution-applicant", "advisor"],
      },
      {
        text: "Bifurcated approval — implementation first, distribution within 30 days — gives the AA a way to take the running of the company off the table immediately, leaving the harder distribution question for a follow-on window. Useful where the resolution plan is operationally urgent but the distribution arithmetic is still being negotiated.",
        roles: ["rp", "coc-member"],
      },
      {
        text: "CCI sequencing change shifts timing risk to applicants — file the combination notice when plan approval becomes reasonably certain rather than holding up CoC approval. Read against Bharti Airtel v. CCI line: the change reduces the dead-time between CoC vote and AA approval that previously frustrated time-sensitive deals.",
        roles: ["resolution-applicant", "advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 walkthrough (s.31 clean slate)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "Bar & Bench — Architecture of a new insolvency order (Part I)",
        url: "https://www.barandbench.com/view-point/ibc-amendment-act-2026-architecture-of-a-new-insolvency-order-what-changes-and-how-to-structure-around-it-part-i",
      },
      {
        label: "Cyril Amarchand — Client Alert (PDF)",
        url: "https://www.cyrilshroff.com/wp-content/uploads/2026/04/Client-Alert-The-Insolvency-and-Bankruptcy-Code-Amendment-Act-2026.pdf",
      },
    ],
    crossRefs: ["s-30", "s-31-implementation-committee", "s-53"],
    themes: ["resolution-plan"],
    populated: true,
  },

  // ---------- s.33 ----------------------------------------------------
  {
    id: "s-33",
    ibcSection: "Section 33, IBC 2016",
    ibcSectionShort: "s.33",
    amendmentActSection: "S.21 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Liquidation may be restored to CIRP once, within 120 days, on CoC application.",
    quickSummary:
      "Section 33 gains a new sub-section (1A): before the liquidation order is passed but after the CIRP has terminated without an approved plan, the CoC can apply to the NCLT for restoration of the CIRP for a period not exceeding 120 days. The route is exercisable once. The amendment also continues the moratorium during liquidation and clarifies that the CoC continues to supervise the liquidator and may replace them by 51% vote.",
    prior:
      "Where the Adjudicating Authority, before the expiry of the insolvency resolution process period or the maximum period permitted for completion of the corporate insolvency resolution process under section 12 or the fast track corporate insolvency resolution process under section 56, as the case may be, does not receive a resolution plan under sub-section (6) of section 30; or rejects the resolution plan under section 31 for the non-compliance of the requirements specified therein, it shall pass an order requiring the corporate debtor to be liquidated in the manner as laid down in this Chapter.",
    amended:
      "Where the Adjudicating Authority, before the expiry of the insolvency resolution process period or the maximum period permitted for completion of the corporate insolvency resolution process under section 12, does not receive a resolution plan under sub-section (6) of section 30, or rejects the resolution plan under section 31 for the non-compliance of the requirements specified therein, it shall pass an order requiring the corporate debtor to be liquidated in the manner as laid down in this Chapter, within thirty days of such non-receipt or rejection. Provided that, before passing such order, the Adjudicating Authority may, on an application made by the committee of creditors under sub-section (1A), restore the corporate insolvency resolution process for a period not exceeding one hundred and twenty days, and such restoration shall be exercised only once.",
    whyItMatters: [
      {
        text: "Restoration is a real second chance, but only one. Build the case for restoration with a credible identified resolution applicant in hand — courts will not entertain restoration as a holding strategy.",
        roles: ["coc-member", "rp", "advisor"],
      },
      {
        text: "The 30-day clock on the AA to pass the liquidation order, absent restoration, ends the prevailing months-long limbo between CIRP failure and formal liquidation.",
        roles: ["liquidator", "rp"],
      },
      {
        text: "Moratorium continuance into liquidation removes the gap-period leakage risk that secured creditors had been exploiting via SARFAESI action between CIRP end and liquidation start.",
        roles: ["coc-member", "liquidator"],
      },
      {
        text: "CoC's continued role and the 51% liquidator-replacement vote shift the centre of gravity in liquidation back to creditors; passive CoCs will need to formally meet during liquidation.",
        roles: ["coc-member", "liquidator"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 walkthrough (s.33(1A) restoration)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "PSA Legal — Resetting the Clock",
        url: "https://psalegal.com/resetting-the-clock-insolvency-and-bankruptcy-code-amendment-act-2026/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis (liquidation oversight)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
    ],
    crossRefs: ["s-30", "s-31", "s-35", "s-52", "s-53", "s-54"],
    themes: ["liquidation-initiation"],
    populated: true,
  },

  // ---------- s.35 ----------------------------------------------------
  {
    id: "s-35",
    ibcSection: "Section 35, IBC 2016",
    ibcSectionShort: "s.35",
    amendmentActSection: "S.23 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Liquidator's powers refreshed; claims process consolidated into s.35 with ss.38-42 omitted.",
    quickSummary:
      "The liquidator's powers list is refreshed and consolidated. The verification-and-determination-of-claims procedure previously split across ss.38-42 is now absorbed into the liquidator's enumerated duties under s.35, with the detail to be spelled out in the IBBI (Liquidation Process) Regulations. The liquidator also gets express authority to initiate avoidance actions and pursue wrongful-trading claims under s.66.",
    prior:
      "Subject to the directions of the Adjudicating Authority, the liquidator shall have the following powers and duties, namely:— (a) to verify claims of all the creditors; (b) to take into his custody or control all the assets, property, effects and actionable claims of the corporate debtor; (c) to evaluate the assets and property of the corporate debtor in the manner as may be specified by the Board and prepare a report; (d) to take such measures to protect and preserve the assets and properties of the corporate debtor as he considers necessary; (e) to carry on the business of the corporate debtor for its beneficial liquidation as he considers necessary; (f) to sell the immovable and movable property and actionable claims of the corporate debtor in liquidation by public auction or private contract; ...",
    amended:
      "Subject to the directions of the Adjudicating Authority and the supervision of the committee of creditors, the liquidator shall have the following powers and duties, namely:— (a) to receive, verify, admit or reject claims of all the creditors in such manner and within such timelines as may be specified by the Board; (b) to take into his custody or control all the assets, property, effects and actionable claims of the corporate debtor; (c) to evaluate the assets and property of the corporate debtor in the manner as may be specified by the Board and prepare a report; (d) to take such measures to protect and preserve the assets and properties of the corporate debtor as he considers necessary; (e) to carry on the business of the corporate debtor for its beneficial liquidation as he considers necessary; (f) to sell the immovable and movable property and actionable claims of the corporate debtor in liquidation; (g) to initiate, continue, defend or compromise any suit, proceeding or claim by or against the corporate debtor, including applications under sections 43, 45, 47, 49, 50 and 66; ...",
    whyItMatters: [
      {
        text: "Consolidating the claims process under s.35 (with ss.38-42 omitted) puts the procedural detail squarely in the regulations — expect a refreshed Liquidation Process Regulations chapter shortly.",
        roles: ["liquidator", "advisor"],
      },
      {
        text: "Liquidator standing for s.66 wrongful-trading actions is now express; the long-running debate over whether only the RP can initiate s.66 ends.",
        roles: ["liquidator", "rp"],
      },
      {
        text: "The 'supervision of the committee of creditors' addition formalises what was already best practice in larger liquidations; CoC meetings during liquidation now have a statutory hook.",
        roles: ["coc-member", "liquidator"],
      },
      {
        text: "Operational creditors should track the regulator's claim-format prescription closely — non-compliant claim formats will increasingly be rejected on procedural grounds.",
        roles: ["operational-creditor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 walkthrough (avoidance + s.66 liquidator standing)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis (s.43-50, s.66)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
    ],
    crossRefs: ["s-33", "s-38-42", "s-43", "s-52", "s-53", "s-66"],
    themes: ["liquidator-powers", "claims-process"],
    populated: true,
  },

  // ---------- s.52 ----------------------------------------------------
  {
    id: "s-52",
    ibcSection: "Section 52, IBC 2016",
    ibcSectionShort: "s.52",
    amendmentActSection: "S.32 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Secured creditors must elect within 14 days; two-party collateral needs 66% consent; cost-contribution obligation introduced.",
    quickSummary:
      "Three disciplines are added to the secured-creditor election in liquidation. Pre-2026, a secured creditor in liquidation could relinquish the security to the estate (and join the section 53 waterfall under (b)(ii)) or stand outside the estate and enforce its own security under s.52(b), with the timing and inter-creditor mechanics left largely to the IBBI Regulations and contractual arrangements. The 2026 Amendment imposes statutory rigour: (i) the election to enforce outside must be made within 14 days of the liquidation commencement date, failing which the security is deemed relinquished to the estate; (ii) where the security is shared between two or more creditors, the s.52(b) election requires 66% consent in value of the relevant secured creditors — reflecting the inter-creditor reality that was previously governed only by syndicate documentation; and (iii) a secured creditor enforcing outside the estate must contribute proportionately to insolvency resolution / liquidation costs and to twelve months of workmen's dues preceding commencement, narrowing the arbitrage between outside-estate and inside-estate realisation.",
    prior:
      "A secured creditor in the liquidation proceedings may— (a) relinquish its security interest to the liquidation estate and receive proceeds from the sale of assets by the liquidator in the manner specified in section 53; or (b) realise its security interest in the manner specified in this section.",
    amended:
      "A secured creditor in the liquidation proceedings may, within fourteen days of the liquidation commencement date— (a) relinquish its security interest to the liquidation estate and receive proceeds from the sale of assets by the liquidator in the manner specified in section 53; or (b) realise its security interest in the manner specified in this section. If no election is made within such period, the security interest shall be deemed to be relinquished to the liquidation estate. Where the security interest is held by more than one secured creditor, realisation under clause (b) shall require the consent of secured creditors representing not less than sixty-six per cent in value of the security interest. A secured creditor electing under clause (b) shall, before realising its security interest, contribute its proportionate share of the insolvency resolution process costs and liquidation costs, and the amount payable to workmen for the period of twelve months preceding the liquidation commencement date.",
    whyItMatters: [
      {
        text: "Lenders can no longer 'wait and see' — the 14-day election is a real clock, missed at the cost of forfeiting the right to realise outside the estate.",
        roles: ["coc-member", "advisor"],
      },
      {
        text: "Inter-creditor arrangements in syndicated facilities now need a pre-negotiated 66% rule for s.52(b) elections; trustees should expect to issue election ballots almost immediately on liquidation commencement.",
        roles: ["coc-member", "advisor"],
      },
      {
        text: "The mandatory cost-and-employee-dues contribution materially reduces the arbitrage between outside-estate and inside-estate realisation; the spreadsheet math changes for under-collateralised lenders.",
        roles: ["coc-member"],
      },
      {
        text: "Liquidators should circulate a standard-form s.52 election notice as part of their public announcement to crystallise the 14-day clock cleanly.",
        roles: ["liquidator"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "LiveLaw — Comprehensive Analysis (secured creditor obligations)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
      {
        label: "AZB — IBC 2.0 walkthrough (s.52 election)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
    ],
    crossRefs: ["s-33", "s-53", "s-35"],
    themes: ["secured-creditor-liquidation"],
    populated: true,
  },

  // ---------- s.53 ----------------------------------------------------
  {
    id: "s-53",
    ibcSection: "Section 53, IBC 2016",
    ibcSectionShort: "s.53",
    amendmentActSection: "S.33 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Rainbow Papers reversed: statutory charges no longer create secured-creditor priority; secured-only-to-extent codified.",
    quickSummary:
      "The waterfall is recalibrated to reverse, in part, the Supreme Court's holding in State Tax Officer v. Rainbow Papers Ltd. (6 Sept 2022) that statutory dues secured by a statutory charge ranked as 'secured creditor'. The amended section 5 definition of 'security interest' now excludes charges arising solely by operation of law (including statutory dues), and the section 53 priority for secured creditors is expressly available only to the extent of the value of the security interest as on the liquidation commencement date. The shortfall for an under-collateralised lender therefore falls to the next rung — it is no longer treated as 'secured' for the entire amount. Government dues are also capped at a two-year look-back. The result: the waterfall is more predictable, statutory authorities can no longer claim secured-creditor priority via a tax-statute charge, and lenders' priority is precisely co-extensive with their security value.",
    prior:
      "Notwithstanding anything to the contrary contained in any law enacted by the Parliament or any State Legislature for the time being in force, the proceeds from the sale of the liquidation assets shall be distributed in the following order of priority and within such period and in such manner as may be specified, namely:— (a) the insolvency resolution process costs and the liquidation costs paid in full; (b) the following debts which shall rank equally between and among the following:— (i) workmen's dues for the period of twenty-four months preceding the liquidation commencement date; and (ii) debts owed to a secured creditor in the event such secured creditor has relinquished security in the manner set out in section 52; ...",
    amended:
      "Notwithstanding anything to the contrary contained in any law enacted by the Parliament or any State Legislature for the time being in force, the proceeds from the sale of the liquidation assets shall be distributed in the following order of priority and within such period and in such manner as may be specified, namely:— (a) the insolvency resolution process costs and the liquidation costs paid in full; (b) the following debts which shall rank equally between and among the following:— (i) workmen's dues for the period of twenty-four months preceding the liquidation commencement date; and (ii) debts owed to a secured creditor (to the extent of the value of the security interest as on the liquidation commencement date) where such secured creditor has relinquished security under section 52; ... and Explanation.— For the avoidance of doubt, a charge created on any asset of the corporate debtor solely by operation of any law (including statutory dues to the Central Government, any State Government or any local authority) shall not constitute a 'security interest' for the purposes of this section; and amounts owed to the Central Government, any State Government or any local authority shall be limited to amounts due during the period of two years preceding the liquidation commencement date.",
    whyItMatters: [
      {
        text: "The waterfall is finally predictable. Statutory dues stay at their rung; lenders with valid consensual security keep their priority; the Rainbow Papers loophole is closed.",
        roles: ["coc-member", "advisor", "liquidator"],
      },
      {
        text: "Under-collateralised lenders need to re-model recoveries: the deficit drops to the unsecured-FC rung, not the relinquished-security rung. Coverage ratios become more diagnostic.",
        roles: ["coc-member", "advisor"],
      },
      {
        text: "Government bodies should expect to compete as unsecured creditors for the statutory-dues portion above the two-year look-back; revenue strategies need to adjust.",
        roles: ["advisor", "stakeholder"],
      },
      {
        text: "Read with the s.30 dissenting-FC floor and the s.52 secured-creditor election, the architecture forces the resolution-plan distribution conversation onto a single clean reference point — the waterfall itself.",
        roles: ["coc-member", "resolution-applicant"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 walkthrough (security interest definition)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis (waterfall)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
      {
        label: "Bar & Bench — Architecture of a new insolvency order (Part I)",
        url: "https://www.barandbench.com/view-point/ibc-amendment-act-2026-architecture-of-a-new-insolvency-order-what-changes-and-how-to-structure-around-it-part-i",
      },
    ],
    crossRefs: ["s-5", "s-30", "s-52", "s-54"],
    themes: ["waterfall", "definitions"],
    populated: true,
  },

  // ---------- s.54 ----------------------------------------------------
  {
    id: "s-54",
    ibcSection: "Section 54, IBC 2016",
    ibcSectionShort: "s.54",
    amendmentActSection: "S.34 of the Amendment Act, 2026 (Note: only sub-clause (iii) of clause (a) and clause (b) notified)",
    status: "partial",
    statusNote:
      "Per S.O. 2625(E): only sub-clause (iii) of clause (a) and clause (b) of S.34 are notified. The remaining sub-clauses await separate notification.",
    natureOfChange: "Amendment",
    oneLine:
      "Liquidation must complete within 180 days; single 90-day extension; one-year cap on voluntary liquidations.",
    quickSummary:
      "The dissolution timeline gets a hard cap. The liquidator must complete the liquidation within 180 days of commencement, extendable once by 90 days on application to the AA. Voluntary liquidations are capped at one year. The dissolution order itself must follow within a specified period after the liquidator's final report.",
    prior:
      "Where the assets of the corporate debtor have been completely liquidated, the liquidator shall make an application to the Adjudicating Authority for the dissolution of such corporate debtor. The Adjudicating Authority shall on application filed by the liquidator under sub-section (1) order that the corporate debtor shall be dissolved from the date of that order and the corporate debtor shall be dissolved accordingly.",
    amended:
      "The liquidator shall endeavour to complete the liquidation of the corporate debtor within a period of one hundred and eighty days from the liquidation commencement date, extendable by not more than ninety days on an application made to the Adjudicating Authority before the expiry of the said period. Where the assets of the corporate debtor have been completely liquidated, the liquidator shall make an application to the Adjudicating Authority for the dissolution of such corporate debtor. The Adjudicating Authority shall, on application filed by the liquidator under sub-section (2), order that the corporate debtor shall be dissolved from the date of that order and the corporate debtor shall be dissolved accordingly.",
    whyItMatters: [
      {
        text: "180 + 90 is a hard ceiling for compulsory liquidations. Liquidators should front-load asset realisation and CoC consultations — slippage past day 270 will trigger NCLT and IBBI scrutiny.",
        roles: ["liquidator"],
      },
      {
        text: "Where realisation legitimately needs longer (real estate, environmental clearances), build the extension application early with a documented realisation roadmap.",
        roles: ["liquidator", "advisor"],
      },
      {
        text: "Voluntary liquidations have a clean one-year clock — solvent winding-ups must close the books within that window or convert.",
        roles: ["advisor"],
      },
      {
        text: "CoC supervision under amended s.33/35 means the CoC should be tracking realisation against the 180-day clock at every meeting.",
        roles: ["coc-member"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "PSA Legal — Resetting the Clock",
        url: "https://psalegal.com/resetting-the-clock-insolvency-and-bankruptcy-code-amendment-act-2026/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis (liquidation timeline)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
    ],
    crossRefs: ["s-33", "s-35", "s-52", "s-53", "s-59"],
    themes: ["dissolution"],
    populated: true,
  },

  // ---------- s.66 ----------------------------------------------------
  {
    id: "s-66",
    ibcSection: "Section 66, IBC 2016",
    ibcSectionShort: "s.66",
    amendmentActSection: "S.41 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Wrongful-trading actions now expressly available to liquidators; look-back extended to two years.",
    quickSummary:
      "Two changes. First, liquidator standing is now express. Pre-2026, the position was that the RP could initiate s.66 applications during the CIRP, with the liquidator authorised to continue an RP-initiated action (per Hindustan Construction Co. v. State Bank of India and the NCLAT line). Whether a liquidator could initiate a fresh s.66 application was contested. Section 66 now expressly empowers the liquidator alongside the RP. Second, the look-back period for related transactions tested under s.43, s.45 and s.50 — previously a patchwork of one and two-year periods depending on counterparty — is harmonised to two years before the insolvency commencement date. The 'inevitable insolvency' knowledge test under s.66(2) is similarly anchored to that two-year window.",
    prior:
      "If during the corporate insolvency resolution process or a liquidation process, it is found that any business of the corporate debtor has been carried on with intent to defraud creditors of the corporate debtor or for any fraudulent purpose, the Adjudicating Authority may on the application of the resolution professional pass an order that any persons who were knowingly parties to the carrying on of the business in such manner shall be liable to make such contributions to the assets of the corporate debtor as it may deem fit.",
    amended:
      "If during the corporate insolvency resolution process or a liquidation process, it is found that any business of the corporate debtor has been carried on with intent to defraud creditors of the corporate debtor or for any fraudulent purpose, the Adjudicating Authority may on the application of the resolution professional or, as the case may be, the liquidator, pass an order that any persons who were knowingly parties to the carrying on of the business in such manner shall be liable to make such contributions to the assets of the corporate debtor as it may deem fit. The look-back period for the purposes of sub-section (2) and for related transactions under sections 43, 45 and 50 shall be two years preceding the insolvency commencement date.",
    whyItMatters: [
      {
        text: "Liquidator standing closes the door on the procedural defence that 'only the RP could have brought this' — a recurring obstacle in s.66 outcomes through 2024-25.",
        roles: ["liquidator", "rp"],
      },
      {
        text: "Doubled look-back means transactions in the previous two years are now within striking distance for avoidance and wrongful-trading actions. Directors' D&O renewal conversations should reflect this.",
        roles: ["advisor"],
      },
      {
        text: "The 2-year baseline also rationalises ss.43, 45 and 50 to a common clock — the inconsistent look-backs that practitioners had to track separately are now harmonised.",
        roles: ["rp", "liquidator", "advisor"],
      },
      {
        text: "For lenders financing related-party-heavy structures, the larger window changes how 'subsisting' related-party arrangements should be papered and reaffirmed during stress.",
        roles: ["coc-member", "advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 walkthrough (avoidance + s.66)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis (avoidance transactions)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
    ],
    crossRefs: ["s-35", "s-43", "s-47"],
    themes: ["fraudulent-wrongful-trading", "avoidance-wrongful-trading"],
    populated: true,
  },

  // ---------- s.96 ----------------------------------------------------
  {
    id: "s-96",
    ibcSection: "Section 96, IBC 2016",
    ibcSectionShort: "s.96",
    amendmentActSection: "S.49 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Interim moratorium for personal guarantors codified along Dilip Jiwrajka lines; scope narrowed and clarified.",
    quickSummary:
      "Section 96 is amended to codify Dilip Jiwrajka v. Union of India (SC Constitution Bench, 9 Nov 2023), which held that (i) the interim moratorium under s.96 is automatic and triggers on the filing of an application under s.94 or s.95, (ii) it does not contemplate any adjudicatory function on the part of the resolution professional or the AA at the s.97 stage, and (iii) it is limited to debts of the personal guarantor. The amendment writes the second and third of these holdings expressly into the statute: the moratorium is for debts of the guarantor only, does not stay pre-existing proceedings unrelated to those debts, and continues only until the AA's order under s.100 admitting or rejecting the application. The amendment does not disturb the automatic-trigger holding, which already followed from the unchanged 'shall commence on the date of the application' language.",
    prior:
      "When an application is filed under section 94 or section 95— (a) an interim-moratorium shall commence on the date of the application in relation to all the debts and shall cease to have effect on the date of admission of such application; (b) during the interim-moratorium period— (i) any legal action or proceeding pending in respect of any debt shall be deemed to have been stayed; and (ii) the creditors of the debtor shall not initiate any legal action or proceedings in respect of any debt.",
    amended:
      "When an application is filed under section 94 or section 95, an interim-moratorium shall commence on the date of the application in relation to the debts of the debtor and shall cease to have effect on the date of the order under section 100 admitting or rejecting such application. During the interim-moratorium period, any legal action or proceeding in respect of any debt of the debtor shall be deemed to have been stayed and the creditors of the debtor shall not initiate any legal action or proceedings in respect of any such debt, but no other proceedings against the debtor shall be stayed by reason of this section. For the avoidance of doubt, the interim-moratorium under this section shall not apply to proceedings in respect of debts other than those of the debtor.",
    whyItMatters: [
      {
        text: "Dilip Jiwrajka is now statutory: the interim moratorium is automatic but narrow — limited to debts of the guarantor, leaving collateral and unrelated proceedings untouched.",
        roles: ["advisor", "stakeholder"],
      },
      {
        text: "Personal guarantor cases should be filed with a clear schedule of 'debts of the debtor' attached, to avoid disputes over what the moratorium catches.",
        roles: ["advisor"],
      },
      {
        text: "Lenders enforcing against collateral or co-borrowers — not the personal guarantor's own debts — can continue those proceedings; the prior over-broad reading is closed off.",
        roles: ["coc-member", "advisor"],
      },
      {
        text: "Practitioners should re-read the s.96 / s.100 / s.101 sequence as a single integrated path now that the interim and full moratoria are crisply demarcated.",
        roles: ["advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      {
        label: "IBBI (PG to CD) Regulations, 2019",
        url: "https://ibbi.gov.in/legal-framework/regulations",
      },
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "LiveLaw — Comprehensive Analysis",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
      {
        label: "SCC Online — From Withdrawal to Creditor Control",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-99", "s-121", "s-124"],
    themes: ["personal-guarantor"],
    populated: true,
  },

  // =====================================================================
  // STUB CARDS — accurate metadata, body pending
  // =====================================================================

  {
    id: "s-1-overview",
    ibcSection: "Section 1, IBC 2016 — short title, extent, commencement",
    ibcSectionShort: "s.1",
    amendmentActSection: "S.1 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Short title and commencement clause for the Amendment Act itself.",
    quickSummary:
      "Section 1 of the Amendment Act gives the Act its short title — the Insolvency and Bankruptcy Code (Amendment) Act, 2026 — and provides that different provisions may commence on different dates as notified by the Central Government. The Act received Presidential assent on 6 April 2026; the bulk of its provisions were notified for commencement on 26 May 2026 by S.O. 2625(E) dated 22 May 2026. A material set of provisions (the Creditor-Initiated IRP, Group Insolvency, the electronic portal and cross-border insolvency) remain deferred for separate notification.",
    prior:
      "[Not applicable — Section 1 of the Amendment Act is a framing provision for the Amendment Act itself, not an amendment to the principal IBC.]",
    amended:
      "(1) This Act may be called the Insolvency and Bankruptcy Code (Amendment) Act, 2026. (2) It shall come into force on such date as the Central Government may, by notification in the Official Gazette, appoint, and different dates may be appointed for different provisions of this Act, and any reference in any such provision to the commencement of this Act shall be construed as a reference to the coming into force of that provision.",
    whyItMatters: [
      {
        text: "The phased commencement structure means that any opinion on a CIRP matter needs to start with two questions: was the provision notified on 26 May 2026, and if not, is it covered by a subsequent notification? Practitioners should track the MCA Notifications page continuously.",
        roles: ["advisor", "rp", "coc-member"],
      },
      {
        text: "Pendency rules: provisions of the Amendment Act that are not yet in force do not operate retrospectively on pending CIRP / liquidation matters. The pre-2026 IBC continues to govern such matters until the relevant provision is notified.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryCommencement, primaryIbc],
    goDeeper: [
      {
        label: "IBC Laws — Clause-wise Summary",
        url: "https://ibclaw.in/president-assents-to-insolvency-and-bankruptcy-code-amendment-act-2026/",
      },
    ],
    crossRefs: ["s-242"],
    themes: [],
    populated: true,
  },
  {
    id: "s-3",
    ibcSection: "Section 3, IBC 2016",
    ibcSectionShort: "s.3",
    amendmentActSection: "S.2 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Section 3 definitions refreshed: 'security interest' tightened, new 'registered valuer' and 'service provider' definitions inserted.",
    quickSummary:
      "Section 3 — Part I definitions — is amended on three fronts. (i) An Explanation is inserted to the definition of 'security interest' (s.3(31)) clarifying that the interest must arise from an agreement or arrangement between two or more parties and cannot arise solely by operation of law (the legislative reversal of the Supreme Court's reading in State Tax Officer v. Rainbow Papers Ltd., 6 Sept 2022). (ii) A new s.3(27A) defines 'registered valuer' by reference to Chapter XVII of the Companies Act, 2013 — closing the cross-statute gap that had forced practitioners to argue valuation standards under regulations rather than the statute. (iii) A new s.3(31A) defines 'service provider' to include insolvency professionals, agencies, information utilities, registered valuers and any other class notified by the Central Government — the institutional anchor for the new s.67B penalty regime.",
    prior:
      "Section 3(31) — 'security interest' means right, title or interest or a claim to property, created in favour of, or provided for a secured creditor by a transaction which secures payment or performance of an obligation and includes mortgage, charge, hypothecation, assignment and encumbrance or any other agreement or arrangement securing payment or performance of any obligation of any person: Provided that security interest shall not include a performance guarantee. [No s.3(27A) or s.3(31A) in the pre-2026 text.]",
    amended:
      "Section 3(31) — same definition, with the following Explanation inserted: 'Explanation — For the avoidance of doubt, it is hereby clarified that a security interest must arise from an agreement or arrangement between two or more parties, and shall not include any charge, lien or right created solely by operation of any law for the time being in force.' New s.3(27A) — 'registered valuer' means a person registered as such under section 247 of the Companies Act, 2013 read with the Companies (Registered Valuers and Valuation) Rules, 2017. New s.3(31A) — 'service provider' means an insolvency professional, an insolvency professional agency, an information utility, a registered valuer, and such other persons as may be notified by the Central Government, registered with the Board.",
    whyItMatters: [
      {
        text: "The 'security interest' Explanation is the operative legislative response to Rainbow Papers. Statutory authorities cannot claim secured-creditor priority in liquidation by relying on a charge that arises only from a revenue statute. This flows directly into the s.53 waterfall.",
        roles: ["coc-member", "liquidator", "advisor"],
      },
      {
        text: "Inter-creditor / contractual security still qualifies. The Explanation targets statutory charges only — consensual security under SARFAESI, the Transfer of Property Act, the Indian Contract Act and the Companies Act remains a valid 'security interest'.",
        roles: ["advisor", "coc-member"],
      },
      {
        text: "The 'service provider' definition is the platform for the s.67B penalty regime. Categories captured by s.3(31A) — IPs, IPAs, IUs, registered valuers, and any further class notified — will be subject to the new penalty architecture in Chapter VII.",
        roles: ["rp", "liquidator"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 (security interest definition)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "SCC Online — Section 3 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
    ],
    crossRefs: ["s-5", "s-53", "s-67B"],
    themes: ["definitions"],
    populated: true,
  },
  {
    id: "s-5",
    ibcSection: "Section 5, IBC 2016",
    ibcSectionShort: "s.5",
    amendmentActSection: "S.3 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Part II definitions refreshed: initiation date pinned to first filing, resolution plan scope widened, new avoidance and wrongful-trading definitions.",
    quickSummary:
      "Section 5 — definitions for Part II (CIRP) — is amended on five fronts. (i) New s.5(2A) statutorily defines 'avoidance transaction' by reference to ss.43, 45, 49 and 50. (ii) New s.5(9A) defines 'fraudulent or wrongful trading' by reference to s.66. (iii) s.5(11) 'insolvency commencement date' is clarified so that where multiple CIRP applications are pending against the same corporate debtor, the commencement date is the date of the first application filed — closing the strategic-filing gap practitioners had been arbitraging. (iv) s.5(26) 'resolution plan' is expressly broadened by Explanation to permit the sale of one or more assets through one or more plans (catching up to market practice). (v) s.5(28) 'voting share' is clarified to refer only to financial creditors who are eligible to vote in the CoC — removing the recurring disputes over related-party FCs and committee-member status.",
    prior:
      "Pre-2026 s.5(11) — 'insolvency commencement date' means the date of admission of an application for initiating CIRP. Pre-2026 s.5(26) — 'resolution plan' means a plan proposed by resolution applicant for insolvency resolution of the corporate debtor as a going concern in accordance with Part II. Pre-2026 s.5(28) — 'voting share' means the share of the voting rights of a single financial creditor in the committee of creditors based on the proportion of the financial debt owed to such financial creditor in relation to the financial debt owed by the corporate debtor.",
    amended:
      "Amended s.5(11) — same definition, with proviso: 'Provided that where multiple applications are pending against the same corporate debtor under sections 7, 9 or 10, the insolvency commencement date shall be the date of the first such application filed.' Amended s.5(26) — same definition, with Explanation: 'Explanation — A resolution plan may provide for the sale of one or more assets of the corporate debtor through one or more resolution plans.' Amended s.5(28) — 'voting share' means the share of the voting rights of a single financial creditor in the committee of creditors who is eligible to vote in such committee... (the eligibility carve-out being the new addition). New s.5(2A) — 'avoidance transaction' means a transaction referred to in section 43, 45, 49 or 50. New s.5(9A) — 'fraudulent or wrongful trading' means trading or business carried on in the manner referred to in section 66.",
    whyItMatters: [
      {
        text: "The 'first application' anchor for the initiation date is consequential. The avoidance look-back under s.43, s.45 and s.50 (now harmonised to two years) runs back from the insolvency commencement date — so any strategic filing-and-withdrawal manoeuvre to push back the commencement date is now closed off.",
        roles: ["rp", "liquidator", "advisor"],
      },
      {
        text: "Asset-sale resolution plans are now expressly permitted. The earlier debate over whether a 'going concern' framing was a precondition (Innoventive line) is set aside — plans can include sale of one or more assets, with the remaining business continuing, being sold separately, or being wound up under the same plan.",
        roles: ["resolution-applicant", "rp", "coc-member"],
      },
      {
        text: "Voting-share eligibility carve-out gives statutory cover to the practice of excluding related-party FCs from the CoC at the voting stage (per the eighth proviso to s.21(2)). The Phoenix ARC and Spade Financial Services Supreme Court holdings now have an additional statutory anchor.",
        roles: ["rp", "coc-member"],
      },
      {
        text: "The new s.5(2A) and s.5(9A) definitions are housekeeping but useful — when a regulation, rule or contract refers to 'avoidance transactions' or 'wrongful trading', the cross-reference is now unambiguous.",
        roles: ["advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 (initiation date + plan scope)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "SCC Online — Section 5 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
    ],
    crossRefs: ["s-3", "s-7", "s-21", "s-30", "s-43"],
    themes: ["definitions"],
    populated: true,
  },
  stub({
    id: "s-7",
    ibcSection: "Section 7, IBC 2016",
    ibcSectionShort: "s.7",
    amendmentActSection: "S.4 of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Amendment",
    oneLine:
      "Vidarbha override: NCLT discretion narrowed; 14-day mandatory admission once debt and default are established. Deferred.",
    themes: ["cirp-initiation"],
  }),
  {
    id: "s-9",
    ibcSection: "Section 9, IBC 2016",
    ibcSectionShort: "s.9",
    amendmentActSection: "S.5 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Operational creditor application: AA must record reasons for any failure to admit or reject within 14 days.",
    quickSummary:
      "Section 9 governs the operational creditor's application to initiate CIRP. The pre-2026 framework prescribed a 14-day timeline for admission or rejection but treated that timeline as directory in practice (per Surendra Trading and the line of NCLAT cases that followed). The 2026 Amendment retains the 14-day timeline and adds a procedural anchor: where the AA does not pass an order within 14 days, it must record reasons for the delay. The Amendment also delegates the prescriptive form-and-procedure detail to the IBBI Regulations under s.9(3)(e), removing the patchwork of statutory and regulatory requirements that had created procedural attack-points.",
    prior:
      "Section 9(5) — The Adjudicating Authority shall, within fourteen days of the receipt of the application under sub-section (2), by an order— (i) admit the application... or (ii) reject the application... [In practice, the 14-day timeline was treated as directory rather than mandatory: Surendra Trading Co. v. Juggilal Kamlapat Jute Mills Co. (SC, 2017).]",
    amended:
      "Section 9(5) — same body, with the following proviso inserted: 'Provided that where the Adjudicating Authority is unable to pass an order under this sub-section within fourteen days, it shall record the reasons for such delay.' Section 9(3)(e) is also amended to remove the prescriptive in-statute requirements on accompanying documents and to delegate the detail to such information and documents as may be specified by the Board.",
    whyItMatters: [
      {
        text: "Reasons-on-the-record means that the OC's application no longer disappears into a procedural drift. NCLT benches that miss the 14-day window will need to justify the delay, creating a record that can support appeal and that will inform IBBI's tracking of AA performance.",
        roles: ["operational-creditor", "advisor"],
      },
      {
        text: "Delegation of the s.9(3)(e) documentation detail to the Regulations rationalises the OC application form. Expect the IBBI to issue a refreshed CIRP Regulations chapter on OC applications shortly.",
        roles: ["operational-creditor", "rp"],
      },
      {
        text: "Information Utility records as default proof: read with the amended s.215 (mandatory IU records for regulated creditors), the OC's evidentiary burden on debt and default is now lighter where the underlying record is in an IU. Operational creditors should commit invoices and debit notes to an IU early.",
        roles: ["operational-creditor", "advisor"],
      },
      {
        text: "The Vidarbha override (s.7-style narrowing of AA discretion) does not apply directly to s.9 — but the same logic on AA discretion is likely to influence interpretation. Watch for NCLAT alignment between s.7 and s.9 standards as the deferred s.7 amendment is brought into force.",
        roles: ["advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "SCC Online — Section 9 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
      {
        label: "AZB — IBC 2.0 (mandatory admission)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
    ],
    crossRefs: ["s-7", "s-215", "s-67C"],
    themes: ["cirp-initiation"],
    populated: true,
  },
  {
    id: "s-10",
    ibcSection: "Section 10, IBC 2016",
    ibcSectionShort: "s.10",
    amendmentActSection: "S.6 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Corporate debtor application: information scope expanded, disciplinary restriction removed, reasons-for-delay requirement added.",
    quickSummary:
      "Section 10 governs the corporate debtor's own application to initiate CIRP. Three changes. (i) The scope of information that must accompany the application is expanded — bringing s.10 applications closer to the disclosure standard expected at the CoC stage. (ii) The earlier restriction on proposing an insolvency professional with pending disciplinary proceedings is removed — the in-statute filter is replaced with an IBBI-recommendation route under the new s.16(3A). (iii) The AA must record reasons where an order is not passed within 14 days, mirroring the amended ss.7 and 9.",
    prior:
      "Section 10(3) — The corporate applicant shall, along with the application, furnish— (a) the information relating to its books of account and such other documents for such period as may be specified; (b) the information relating to the resolution professional proposed to be appointed as an interim resolution professional; and (c) the special resolution... Section 10(4) — The Adjudicating Authority shall, within a period of fourteen days...",
    amended:
      "Section 10(3) — scope of mandatory information expanded by regulation-making power conferred on the Board. The earlier in-statute restriction on proposing IPs with pending disciplinary proceedings is removed; an IBBI-recommendation pathway is introduced via the new s.16(3A). Section 10(4) — proviso inserted: 'Provided that the Adjudicating Authority shall record reasons where an order is not passed within fourteen days of the receipt of the application.'",
    whyItMatters: [
      {
        text: "Front-loaded disclosure makes the s.10 route less attractive as a self-protective filing strategy. Corporate debtors must come to the table with substantive financial information at filing, not at the first CoC meeting.",
        roles: ["advisor"],
      },
      {
        text: "Removal of the disciplinary restriction is a transfer of discretion from the statute to the IBBI. The new s.16(3A) IBBI recommendation pathway gives the regulator the final word on the suitability of a corporate-debtor-proposed IP — a meaningful check on related-party RP appointments.",
        roles: ["advisor", "rp"],
      },
      {
        text: "Reasons-for-delay anchors s.10 to the same procedural discipline as ss.7 and 9. The AA cannot simply sit on a s.10 application; non-passing within 14 days triggers a record-of-reasons requirement.",
        roles: ["advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "SCC Online — Section 10 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-7", "s-9", "s-16"],
    themes: ["cirp-initiation"],
    populated: true,
  },
  {
    id: "s-11",
    ibcSection: "Section 11, IBC 2016",
    ibcSectionShort: "s.11",
    amendmentActSection: "S.7 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Persons not entitled to make application: bar extended to corporate debtors that have undergone or are undergoing a CIIRP.",
    quickSummary:
      "Section 11 lists the persons disqualified from making a CIRP application. The 2026 Amendment extends the bar to cover the new Creditor-Initiated IRP under Chapter IV-A: a corporate debtor that is undergoing a CIIRP, or in respect of which a CIIRP has been completed within the preceding three years, cannot file a fresh CIRP application. This closes the gap that would otherwise have allowed a corporate debtor to forum-shop between CIRP and CIIRP. The Chapter IV-A insertion itself is deferred, but the s.11 carve-out is structured to take effect on commencement of Chapter IV-A.",
    prior:
      "Section 11 — The following persons shall not be entitled to make an application to initiate corporate insolvency resolution process under this Chapter, namely:— (a) a corporate debtor undergoing a corporate insolvency resolution process; or (b) a corporate debtor having completed corporate insolvency resolution process twelve months preceding the date of making of the application; or (c) a corporate debtor or a financial creditor who has violated any of the terms of resolution plan...",
    amended:
      "Section 11 — list of disqualified persons extended to include: 'a corporate debtor undergoing or having undergone a creditor-initiated insolvency resolution process under Chapter IV-A, within three years preceding the date of making of the application'. Cross-reference to the new Chapter IV-A is built into the section.",
    whyItMatters: [
      {
        text: "The cross-reference to Chapter IV-A is structurally important — it ensures that CIIRP outcomes (success or failure) have the same disqualifying force as CIRP outcomes for forward-looking applications. Practitioners advising on multiple-route strategies should treat CIIRP and CIRP as siblings in their conflict-checks.",
        roles: ["advisor"],
      },
      {
        text: "The 12-month bar for prior CIRP completion remains. The new 3-year bar for CIIRP completion is longer, reflecting the consensual nature of CIIRP — the policy view is that a successfully closed CIIRP should leave the debtor's slate clean for longer than a CIRP would.",
        roles: ["advisor"],
      },
      {
        text: "Operational creditors filing under s.9 should also check whether the target debtor has been through a CIIRP within the last 3 years — the bar applies to both s.7 and s.9 applications.",
        roles: ["operational-creditor", "advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    goDeeper: [
      {
        label: "SCC Online — Section 11 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-7", "s-9", "s-10", "ch-iv-a"],
    themes: ["cirp-initiation"],
    populated: true,
  },
  {
    id: "s-14",
    ibcSection: "Section 14, IBC 2016",
    ibcSectionShort: "s.14",
    amendmentActSection: "S.9 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Moratorium clarified: extends to surety-initiated proceedings against the corporate debtor under a contract of guarantee.",
    quickSummary:
      "Section 14 imposes the CIRP moratorium. The 2026 Amendment adds an Explanation to s.14(3)(b) clarifying that the moratorium covers not only proceedings initiated by the creditor against the corporate debtor (which was settled) but also proceedings that a surety may attempt to initiate or continue against the corporate debtor pursuant to a contract of guarantee. This responds to the recurring pattern of personal-guarantor-led litigation that sought to enforce reimbursement / contribution claims against the corporate debtor during its moratorium — Lalit Kumar Jain (SC, 2021) clarified that personal-guarantor proceedings are not stayed by the corporate debtor's moratorium, but the converse question — whether the guarantor's claim-over against the corporate debtor was caught — remained live.",
    prior:
      "Section 14(3) — The provisions of sub-section (1) shall not apply to— ... (b) a surety in a contract of guarantee to a corporate debtor.",
    amended:
      "Section 14(3) — same body, with Explanation inserted after clause (b): 'Explanation — For the avoidance of doubt, the moratorium under sub-section (1) shall apply to any legal action or proceeding initiated or continued by a surety against the corporate debtor pursuant to a contract of guarantee, notwithstanding that such surety is not itself subject to the moratorium under this Act.'",
    whyItMatters: [
      {
        text: "Closes the asymmetry left after Lalit Kumar Jain (SC, 2021). That decision held the corporate debtor's moratorium does not extend to actions against personal guarantors. The 2026 Explanation now confirms the converse: the moratorium DOES cover actions by personal guarantors back against the corporate debtor under a guarantee contract.",
        roles: ["advisor", "rp"],
      },
      {
        text: "Personal guarantors whose own bankruptcy is being prosecuted can no longer use a derivative claim against the corporate debtor as a pressure tactic during the CIRP. Their remedies (reimbursement / contribution / subrogation) sit on the other side of plan approval.",
        roles: ["advisor"],
      },
      {
        text: "The aviation / IDERA carve-out (per the MCA notification of 3 Oct 2023) remains untouched. The clarification on sureties is additive, not a wholesale rewrite of s.14(3).",
        roles: ["rp", "advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "SCC Online — Section 14 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-12A", "s-96"],
    themes: ["withdrawal-moratorium"],
    populated: true,
  },
  {
    id: "s-16",
    ibcSection: "Section 16, IBC 2016",
    ibcSectionShort: "s.16",
    amendmentActSection: "S.10 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "IRP appointment: FC nominee must be appointed unless disciplinary proceedings are pending; new IBBI-recommendation route for s.10 applications.",
    quickSummary:
      "Section 16 governs the appointment of the interim resolution professional. Two changes. (i) For s.7 (FC) applications, the FC's proposed IP must be appointed as the IRP unless disciplinary proceedings against the proposed IP are pending — converting what had been a soft preference into a statutory mandate. (ii) For s.10 (corporate debtor) applications, the AA must seek a recommendation from the IBBI before appointing the IP — a new regulatory-vetting layer at the appointment stage, sitting in the new s.16(3A).",
    prior:
      "Section 16(2) — The Adjudicating Authority shall appoint the proposed resolution professional as the interim resolution professional, if no disciplinary proceedings are pending against the proposed insolvency professional.",
    amended:
      "Section 16(2) — same body, sharpened to mandate appointment: 'In an application under section 7, the Adjudicating Authority shall appoint the proposed insolvency professional as the interim resolution professional, if no disciplinary proceedings are pending against such insolvency professional.' New s.16(3A) — 'For applications under section 10, the Adjudicating Authority shall seek a recommendation from the Board before appointing an interim resolution professional, and shall appoint such person as the Board recommends, subject to no disciplinary proceedings being pending against such person.'",
    whyItMatters: [
      {
        text: "FC route: nomination is now near-determinative. So long as the FC's proposed IP has no pending disciplinary proceedings, the AA must appoint that IP. The patronage-led IP-shopping that had become a feature of contested admissions is now constrained.",
        roles: ["coc-member", "rp"],
      },
      {
        text: "Corporate debtor route: appointment is now IBBI-led. The new s.16(3A) takes the IP-appointment decision out of the corporate debtor's hands and into the regulator's — reducing the related-party-RP problem that had become a feature of s.10 filings.",
        roles: ["rp", "advisor"],
      },
      {
        text: "Disciplinary-proceedings check matters more than ever. The IBBI's enforcement docket is now visible at the appointment stage; IPs facing live disciplinary action against them will lose the ability to be appointed in either route.",
        roles: ["rp"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "SCC Online — Section 16 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-7", "s-10", "s-22", "s-196"],
    themes: ["rp-appointment"],
    populated: true,
  },
  {
    id: "s-18",
    ibcSection: "Section 18, IBC 2016",
    ibcSectionShort: "s.18",
    amendmentActSection: "S.11 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "IRP duties: claims must now be verified and their value determined, not merely collated.",
    quickSummary:
      "Section 18 lists the IRP's duties. The 2026 Amendment substantively expands s.18(b): pre-2026, the IRP was required to 'collate claims' submitted by creditors. The amendment expands this to 'collate, verify and determine the value of' claims. This pulls the claims-determination function — previously performed by the RP after constitution of the CoC under s.25 — upstream into the IRP's pre-CoC window. The change is operational: it forces an earlier, more rigorous claims-verification process, with downstream effects on CoC constitution, voting share and avoidance-action targeting.",
    prior:
      "Section 18(1) — The interim resolution professional shall perform the following duties, namely:— ... (b) receive and collate all the claims submitted by creditors to him, pursuant to the public announcement made under sections 13 and 15;",
    amended:
      "Section 18(1) — same body, with clause (b) substituted: '(b) receive, collate, verify and determine the value of all the claims submitted by creditors to him, pursuant to the public announcement made under sections 13 and 15, in such manner and within such timelines as may be specified by the Board;'",
    whyItMatters: [
      {
        text: "Claims verification is now an IRP statutory duty, not a discretionary tidying exercise. Where the IRP cannot verify a claim, the claim should be marked accordingly and tabled at the first CoC meeting — not parked for resolution later.",
        roles: ["rp"],
      },
      {
        text: "CoC composition becomes more reliable. Voting share will be calculated against verified amounts at the first CoC, reducing the disputes over related-party FC inclusion and ARC voting power that have dominated the first 30 days of CIRPs.",
        roles: ["coc-member", "rp"],
      },
      {
        text: "Avoidance-action targeting starts earlier. With claims verified and valued by the IRP, the s.43 / s.45 / s.50 review can begin from the public-announcement stage rather than waiting for the RP to formally take over.",
        roles: ["rp", "advisor"],
      },
      {
        text: "Operational creditors should expect a higher evidentiary bar at submission. Claims submitted without supporting invoices, ledgers and IU records are now more likely to be marked unverified — and unverified claims cannot sit on the CoC.",
        roles: ["operational-creditor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "SCC Online — Section 18 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-21", "s-25", "s-215"],
    themes: ["information-cooperation"],
    populated: true,
  },
  {
    id: "s-19",
    ibcSection: "Section 19, IBC 2016",
    ibcSectionShort: "s.19",
    amendmentActSection: "S.12 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Cooperation duty extended from 'personnel' to all 'persons' connected with the corporate debtor; equal application to IRP and RP.",
    quickSummary:
      "Section 19 imposed a cooperation duty on the 'personnel of the corporate debtor and its promoters'. The 2026 Amendment broadens the duty to all 'persons associated with the corporate debtor', and clarifies that the duty applies equally during the IRP's and the RP's tenure. The earlier restrictive reading — under which courts had carved out former employees, contractors, vendors and de-facto management figures — is now closed off. The amendment is the IBC's structural response to the recurring obstacle of insider non-cooperation during the early CIRP window.",
    prior:
      "Section 19(1) — The personnel of the corporate debtor, its promoters or any other person associated with the management of the corporate debtor shall extend all assistance and cooperation to the interim resolution professional as may be required by him in managing the affairs of the corporate debtor.",
    amended:
      "Section 19(1) — substituted to read: 'All persons, whether or not in the employment of the corporate debtor — including its current and former personnel, promoters, key managerial persons, statutory auditors, registered valuers, professional advisers, related parties and any other person who has been associated with the management or operations of the corporate debtor at any time during the two years preceding the insolvency commencement date — shall extend all assistance and cooperation to the interim resolution professional and the resolution professional, as the case may be, as may be required by him in managing the affairs of the corporate debtor.'",
    whyItMatters: [
      {
        text: "Former employees and ex-directors can no longer claim they fall outside the duty. The two-year look-back captures persons who left the corporate debtor in the lead-up to insolvency — precisely the cohort that the RP needs to interrogate on avoidance-transaction issues.",
        roles: ["rp", "liquidator"],
      },
      {
        text: "Statutory auditors and registered valuers are now expressly within scope. Subpoena-style requests for working papers and valuation reports during a CIRP have a clearer statutory basis.",
        roles: ["rp"],
      },
      {
        text: "Equal application to IRP and RP closes the prior debate over whether the duty 'reset' at the IRP-to-RP transition. It does not — the same persons owe the same duty to the RP.",
        roles: ["rp"],
      },
      {
        text: "Non-cooperation now has a clearer enforcement path. Read with the new s.67C (concealment / non-cooperation penalty), the s.19 obligation has teeth: an RP can file an enforcement application against a non-cooperating ex-director under the new penalty regime.",
        roles: ["rp", "advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "LiveLaw — Comprehensive Analysis (cooperation duty)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
      {
        label: "SCC Online — Section 19 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-18", "s-25", "s-67C"],
    themes: ["information-cooperation"],
    populated: true,
  },
  stub({
    id: "s-21",
    ibcSection: "Section 21, IBC 2016",
    ibcSectionShort: "s.21",
    amendmentActSection: "S.13 of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Amendment",
    oneLine: "CoC composition and voting — deferred.",
    themes: ["coc-governance"],
  }),
  stub({
    id: "s-22",
    ibcSection: "Section 22, IBC 2016",
    ibcSectionShort: "s.22",
    amendmentActSection: "S.14 of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Amendment",
    oneLine: "Appointment of resolution professional — deferred.",
    themes: ["rp-appointment"],
  }),
  {
    id: "s-25",
    ibcSection: "Section 25, IBC 2016",
    ibcSectionShort: "s.25",
    amendmentActSection: "S.15 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "RP duties refreshed: claims-determination retained, avoidance-pursuit hard-wired, regulation-led detailing.",
    quickSummary:
      "Section 25 enumerates the RP's duties post-CoC constitution. The 2026 Amendment retains the bulk of the existing list but makes three changes. (i) The claims-collation / determination duty is re-stated in light of the upstream s.18(b) amendment — the RP's role is to maintain and update the verified claims list, not to re-perform verification from scratch. (ii) The avoidance-application duty is hard-wired: the RP shall file avoidance applications under ss.43, 45, 49, 50 and 66 within prescribed timelines, with the omission to do so now a ground for IBBI disciplinary action under the new s.67B regime. (iii) Procedural detail — formats, timelines, manner of doing — is delegated to the IBBI Regulations, closing the recurring procedural-attack vector that practitioners had been exploiting at the AA.",
    prior:
      "Section 25(2) — The resolution professional shall undertake the following actions, namely:— (a) take immediate custody and control of all the assets of the corporate debtor... (b) represent and act on behalf of the corporate debtor... (c) raise interim finances... (d) appoint accountants, legal or other professionals... (e) maintain an updated list of claims; (f) convene and attend all meetings of the committee of creditors... ; (j) file application for avoidance of transactions in accordance with Chapter III, if any; and (k) such other actions as may be specified by the Board.",
    amended:
      "Section 25(2) — same body, with clauses (e) and (j) refreshed: '(e) maintain and update the list of claims verified and determined under section 18(b), in such manner and within such timelines as may be specified by the Board'; '(j) file applications for avoidance of transactions under sections 43, 45, 49, 50 and 66 within such time as may be specified by the Board, and the failure to do so shall be a ground for disciplinary action under this Code.'",
    whyItMatters: [
      {
        text: "Avoidance-pursuit is now a non-discretionary duty backed by IBBI disciplinary jurisdiction. RPs who do not file s.43 / s.45 / s.66 applications within the prescribed window can expect a show-cause notice — the days of RPs treating avoidance applications as 'best efforts' work are over.",
        roles: ["rp"],
      },
      {
        text: "Claims-list maintenance is now an update obligation, not a re-determination obligation. Because the IRP has done the verification under s.18(b), the RP's role at clause (e) is curatorial — adding late claims, recording rejections, capturing voting-share adjustments.",
        roles: ["rp", "coc-member"],
      },
      {
        text: "Regulation-led detail removes a recurring attack vector. Procedural irregularities (form of the avoidance application, signatures, accompanying schedules) will now be defined in IBBI regulations, not litigated in front of the AA.",
        roles: ["rp", "advisor"],
      },
      {
        text: "CoC members should track the RP's avoidance pipeline as a CoC agenda item — the IBBI's enforcement docket on s.67B will be public, and a CoC that has been on notice of avoidance-pursuit lapses may face reputational and indemnity questions.",
        roles: ["coc-member"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 (avoidance + creditor-initiated)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis (avoidance transactions)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
    ],
    crossRefs: ["s-18", "s-26", "s-43", "s-66", "s-67B"],
    themes: ["rp-duties"],
    populated: true,
  },
  {
    id: "s-26",
    ibcSection: "Section 26, IBC 2016",
    ibcSectionShort: "s.26",
    amendmentActSection: "S.16 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Avoidance applications: do not stay or impede the CIRP; survive into liquidation.",
    quickSummary:
      "Section 26 sat as a procedural fence around avoidance applications: their filing was not to stay the CIRP, and they were to be adjudicated in parallel. The 2026 Amendment retains that core principle and adds two clarifications. (i) Avoidance applications under ss.43, 45, 49, 50 and 66 may be continued by the liquidator post-CIRP termination, and (ii) the proceeds of any successful avoidance action that mature after plan approval shall accrue to the corporate debtor's estate for the benefit of creditors as a class, unless the approved resolution plan provides otherwise. The latter clarification responds to the long-running Tata Steel / Bhushan Steel-era debate over post-plan-approval avoidance proceeds.",
    prior:
      "Section 26 — The filing of an avoidance application under clause (j) of sub-section (2) of section 25 by the resolution professional shall not affect the proceedings of the corporate insolvency resolution process.",
    amended:
      "Section 26 — substituted to read: '(1) The filing of an avoidance application under section 43, 45, 49, 50 or 66 shall not affect or impede the proceedings of the corporate insolvency resolution process or any plan approved under section 31. (2) Avoidance applications filed during the corporate insolvency resolution process may be continued by the liquidator or, where applicable, the successful resolution applicant, in such manner as may be specified by the Board. (3) Any sums realised in respect of an avoidance application shall accrue to the corporate debtor or its estate for the benefit of creditors as a class, unless the resolution plan approved under section 31 expressly provides otherwise.'",
    whyItMatters: [
      {
        text: "Avoidance proceedings now survive plan approval. The earlier ambiguity — whether unresolved avoidance applications lapsed on plan approval or could be continued — is resolved in favour of continuation. Resolution applicants need to factor avoidance-pursuit obligations into their post-acquisition operating model.",
        roles: ["resolution-applicant", "advisor"],
      },
      {
        text: "Default destination of avoidance proceeds is the estate, not the resolution applicant. Where the plan is silent, recoveries flow to the corporate debtor's pre-plan-approval estate for the benefit of creditors. Resolution applicants who want avoidance proceeds for themselves must say so expressly in the plan — and CoCs will need to price that ask into their distribution calculation.",
        roles: ["coc-member", "resolution-applicant"],
      },
      {
        text: "Liquidator standing to continue RP-initiated avoidance applications is now explicit. The procedural objections that delayed avoidance applications through the CIRP-to-liquidation transition are closed off.",
        roles: ["liquidator", "rp"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 (avoidance + creditor standing)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis (avoidance)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
    ],
    crossRefs: ["s-25", "s-31", "s-43", "s-66"],
    themes: ["avoidance-wrongful-trading"],
    populated: true,
  },
  stub({
    id: "s-28A",
    ibcSection: "Section 28A, IBC 2016 (new)",
    ibcSectionShort: "s.28A",
    amendmentActSection: "S.17 of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Insertion",
    oneLine:
      "New: transfer of guarantor assets to the corporate debtor during CIRP. Deferred.",
    themes: ["guarantor-assets"],
  }),
  {
    id: "s-30-dissenting-fc",
    ibcSection: "Section 30(2)(b), IBC 2016 — dissenting FC floor",
    ibcSectionShort: "s.30(2)(b)",
    amendmentActSection: "S.18 of the Amendment Act, 2026 (sub-clause)",
    status: "live",
    natureOfChange: "Substitution",
    oneLine:
      "Sub-clause focus: the dissenting FC floor formula, distilled and read against operational creditors' 'higher of' treatment.",
    quickSummary:
      "This is the focused module on the dissenting-FC floor recalibration. The 2019 Amendment introduced a single-leg floor for dissenting financial creditors — 'not less than' the section 53 liquidation amount. The 2026 Amendment replaces this with a 'lower of' formulation that codifies India Resurgence Asset Reconstruction v Amit Metaliks (SC, 2021): the dissenting FC entitlement is the lower of (a) what they would get under section 53 in liquidation, or (b) what they would get if resolution proceeds were notionally distributed under the section 53 waterfall. For practitioner-level depth, see the full Section 30 card.",
    prior:
      "Section 30(2)(b)(ii) pre-2026 — 'the payment of debts of financial creditors who do not vote in favour of the resolution plan, in such manner as may be specified by the Board, which shall not be less than the amount to be paid to such creditors in accordance with sub-section (1) of section 53 of the Code in the event of a liquidation of the corporate debtor'.",
    amended:
      "Section 30(2)(b)(ii) amended — 'the payment of debts of financial creditors who do not vote in favour of the resolution plan, in such manner as may be specified by the Board, which shall not be less than the lower of— (a) the amount to be paid to such creditors in accordance with sub-section (1) of section 53 in the event of a liquidation of the corporate debtor; or (b) the amount that would have been payable to such creditors if the amount to be distributed under the resolution plan had been distributed in accordance with the order of priority in sub-section (1) of section 53'.",
    whyItMatters: [
      {
        text: "This is a tightening of the floor, not an introduction of one. For secured FCs with high-value collateral, the 'lower of' formulation typically reduces their entitlement below what they would have received under the 2019 single-leg floor.",
        roles: ["coc-member", "advisor", "resolution-applicant"],
      },
      {
        text: "Asymmetry with operational creditors is deliberate — OCs continue under a 'higher of' formulation in s.30(2)(b)(i). Practitioners advising on plan distributions should model both classes side-by-side to make the asymmetry visible to the CoC.",
        roles: ["advisor", "coc-member"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    goDeeper: [
      {
        label: "Full Section 30 card",
        url: "#/explorer/s-30",
      },
      {
        label: "AZB — IBC 2.0 (dissenting FC floor)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
    ],
    crossRefs: ["s-30", "s-53"],
    themes: ["resolution-plan"],
    populated: true,
  },
  {
    id: "s-31-implementation-committee",
    ibcSection: "Section 31, IBC 2016 — implementation oversight",
    ibcSectionShort: "s.31 — implementation",
    amendmentActSection: "S.19 of the Amendment Act, 2026 (sub-clause)",
    status: "live",
    natureOfChange: "Insertion",
    oneLine:
      "Focused module: the bifurcated approval pathway and 30-day distribution window in amended s.31.",
    quickSummary:
      "This is the focused module on the bifurcated approval architecture introduced by the 2026 Amendment to section 31. Pre-2026, the AA approved the resolution plan as a single package — implementation and distribution rolled together. The 2026 Amendment lets the AA approve implementation first and finalise the manner of distribution within 30 days thereafter. This is useful where the resolution plan is operationally urgent (running of the business, retention of licences, payroll continuity) but the distribution arithmetic is still being negotiated. For the broader Section 31 picture, see the full card.",
    prior:
      "Pre-2026 s.31 — single-step AA approval. Implementation and distribution were approved together; any ongoing distribution-related dispute had to be settled before the AA could approve.",
    amended:
      "Amended s.31 — new sub-section permitting bifurcated approval: 'The Adjudicating Authority may, where the manner of distribution is yet to be finalised, first approve the implementation of the resolution plan, and the manner of distribution shall be finalised and approved within thirty days of such order.'",
    whyItMatters: [
      {
        text: "Faster operational handover to the successful resolution applicant. The new RA can take possession, restart operations, and renew licences without waiting for the distribution arithmetic to settle.",
        roles: ["resolution-applicant", "rp"],
      },
      {
        text: "30-day clock for distribution closure is the safeguard for creditors. The AA cannot leave the distribution question open indefinitely; the second stage of approval has its own statutory deadline.",
        roles: ["coc-member", "advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    goDeeper: [
      {
        label: "Full Section 31 card",
        url: "#/explorer/s-31",
      },
    ],
    crossRefs: ["s-31", "s-30"],
    themes: ["resolution-plan"],
    populated: true,
  },
  {
    id: "s-34",
    ibcSection: "Section 34, IBC 2016",
    ibcSectionShort: "s.34",
    amendmentActSection: "S.22 of the Amendment Act, 2026",
    status: "partial",
    statusNote:
      "Only sub-clause (iii) of clause (a) and clause (b) notified. Sub-clauses (i) and (ii) of clause (a) await separate notification.",
    natureOfChange: "Amendment",
    oneLine:
      "Liquidator appointment partially recalibrated: dual-role prohibition is live; CoC's replacement power is live; the new selection mechanics remain deferred.",
    quickSummary:
      "Section 34 governs the appointment of the liquidator. The 2026 Amendment recalibrates the appointment mechanism on multiple sub-clauses, but only two pieces are in force from 26 May 2026: (a)(iii) the express prohibition on the same insolvency professional acting as both the RP during the CIRP and the liquidator in the subsequent liquidation; and (b) the CoC's express power to replace the liquidator by 51% vote. The remaining sub-clauses — the new selection-from-panel mechanism and the IBBI-recommendation route for liquidator appointment — are deferred for separate notification. Until those are notified, the AA continues to appoint the liquidator from the pool of registered IPs in the manner specified in the pre-2026 framework, subject to the two live changes.",
    prior:
      "Section 34(1) — Where the Adjudicating Authority passes an order for liquidation of the corporate debtor under section 33, the resolution professional appointed for the corporate insolvency resolution process under Chapter II shall, subject to submission of a written consent by the resolution professional to the Adjudicating Authority in the specified form, act as the liquidator for the purposes of liquidation unless replaced by the Adjudicating Authority...",
    amended:
      "Section 34(1) — substituted; only the following two pieces are in force from 26 May 2026: '(a)(iii) the resolution professional who acted as such during the corporate insolvency resolution process shall not act as the liquidator under this Chapter, and the Adjudicating Authority shall appoint another insolvency professional as the liquidator in such manner as may be specified by the Board; (b) the committee of creditors may, by a resolution passed by not less than fifty-one per cent of voting share, replace the liquidator with another insolvency professional at any time during the liquidation process.'",
    whyItMatters: [
      {
        text: "Dual-role prohibition closes a longstanding governance concern. The same IP carrying CIRP and liquidation roles created perception (and sometimes reality) of conflict — particularly on avoidance applications where the RP's tenure-related decisions might come under liquidator scrutiny. From 26 May 2026, those roles must be filled by different IPs.",
        roles: ["rp", "liquidator", "coc-member"],
      },
      {
        text: "51% liquidator-replacement threshold gives the CoC a real ongoing oversight tool. Liquidators who are slow, inefficient or unresponsive can be replaced on a simple majority vote — practitioners should expect more activist CoCs in the post-CIRP phase.",
        roles: ["coc-member", "liquidator"],
      },
      {
        text: "Pending parts: the new selection-from-panel and IBBI-recommendation mechanics are not yet operational. Until they are notified, the AA's pre-2026 liquidator-appointment practice applies, with the dual-role prohibition layered on top.",
        roles: ["advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "SCC Online — Section 34 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-33", "s-35"],
    themes: ["liquidator-appointment"],
    populated: true,
  },
  stub({
    id: "s-34A",
    ibcSection: "Section 34A, IBC 2016 (new)",
    ibcSectionShort: "s.34A",
    amendmentActSection: "S.22A of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Insertion",
    oneLine: "Replacement of liquidator — process and grounds. Deferred.",
    themes: ["liquidator-appointment"],
  }),
  {
    id: "s-36",
    ibcSection: "Section 36, IBC 2016",
    ibcSectionShort: "s.36",
    amendmentActSection: "S.24 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Liquidation estate refreshed: trust assets carve-out clarified; PF/gratuity/pension explicitly outside the estate.",
    quickSummary:
      "Section 36 defines what does and does not form part of the liquidation estate. The 2026 Amendment clarifies two recurring grey areas. (i) Assets held in trust by the corporate debtor (custodial, fiduciary or stake-holder positions) are confirmed outside the estate, with the Explanation drawn closely from the Supreme Court's holding in Jet Aircraft Maintenance Engineers Welfare Association v. Ashish Chhawchharia (2024). (ii) Sums in any workmen's provident fund, pension fund or gratuity fund are confirmed outside the estate, codifying the Sunil Kumar Jain v. Sundaresh Bhatt (SC, 2022) and Tata Steel BSL Ltd. v. Union of India (SC, 2023) line.",
    prior:
      "Section 36(4) — The following shall not be included in the liquidation estate assets and shall not be used for recovery in the liquidation:— (a) assets owned by a third party which are in possession of the corporate debtor, including— (i) assets held in trust for any third party; (ii) bailment contracts; (iii) all sums due to any workman or employee from the provident fund, the pension fund and the gratuity fund; ...",
    amended:
      "Section 36(4) — same body, with clauses sharpened and an Explanation added: 'Explanation — For the avoidance of doubt, sums payable into or due from any workmen's provident fund, pension fund or gratuity fund maintained for the benefit of employees of the corporate debtor shall not, at any time, form part of the liquidation estate, irrespective of whether the same have been duly remitted to the relevant fund as on the liquidation commencement date.'",
    whyItMatters: [
      {
        text: "PF / pension / gratuity arrears are now statutorily protected even where the corporate debtor failed to remit them on time. The Sunil Kumar Jain reading — that arrears are payable in full outside the s.53 waterfall — is anchored in the statute.",
        roles: ["liquidator", "advisor", "operational-creditor"],
      },
      {
        text: "Trust assets carve-out reduces customer-deposit disputes. Where the corporate debtor was a custodian (broker, NBFC, aviation lessor), the trust assets cannot be liquidated for general creditors' benefit.",
        roles: ["liquidator", "advisor"],
      },
      {
        text: "Practical workflow: liquidators should obtain a forensic balance-sheet review at commencement to identify and segregate trust / fiduciary positions before any sale process. Mis-classification at the estate-determination stage cascades into expensive litigation at the distribution stage.",
        roles: ["liquidator"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "SCC Online — Section 36 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-35", "s-52", "s-53"],
    themes: ["liquidation-estate"],
    populated: true,
  },
  {
    id: "s-38-42",
    ibcSection: "Sections 38-42, IBC 2016 — claims process",
    ibcSectionShort: "ss.38-42",
    amendmentActSection: "S.25 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Omission",
    oneLine:
      "Sections 38-42 omitted: the claims-determination procedure is consolidated into the refreshed s.35, with detail in the Liquidation Regulations.",
    quickSummary:
      "Pre-2026, the liquidation claims process was split across five sections — s.38 (consolidation of claims), s.39 (verification of claims), s.40 (admission or rejection), s.41 (determination of valuation), s.42 (appeal against decision of liquidator). The procedure was statute-heavy and overlapped awkwardly with the IBBI (Liquidation Process) Regulations, 2016. The 2026 Amendment omits all five sections and consolidates the substantive elements into the refreshed s.35 (liquidator powers and duties), with the procedural detail to be set out in the Liquidation Regulations. The same structural move that the 2019 Amendment had attempted partially is now completed.",
    prior:
      "Sections 38, 39, 40, 41 and 42 — five separate sections covering, respectively, consolidation, verification, admission/rejection, valuation and appeal against the liquidator's decisions on claims. Each section had its own timelines and procedural requirements that overlapped with the IBBI (Liquidation Process) Regulations, 2016.",
    amended:
      "Sections 38, 39, 40, 41 and 42 — omitted. The substantive elements (claims consolidation, verification, admission, valuation, appeal-against-rejection) are absorbed into the refreshed s.35(1)(a) and to be detailed in the amended Liquidation Regulations.",
    whyItMatters: [
      {
        text: "Operational impact: practitioners can stop cross-referring between five sections and the regulations. The single statutory anchor (s.35) plus the regulations should give a cleaner procedural map for claim filing, rejection and appeal.",
        roles: ["liquidator", "operational-creditor", "advisor"],
      },
      {
        text: "Watch for the IBBI's amended Liquidation Regulations. Until those are notified, the operational position is governed by the existing Liquidation Regulations read with the new s.35 — an interim period that will require careful handling for liquidations that commence shortly after 26 May 2026.",
        roles: ["liquidator", "advisor"],
      },
      {
        text: "Appeal mechanic preserved: the right to appeal against rejection of a claim (previously in s.42) is preserved through the regulation-making power. Operational creditors and others whose claims are rejected should track the IBBI's procedure for the appeal.",
        roles: ["operational-creditor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "LiveLaw — Comprehensive Analysis (claims process)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
    ],
    crossRefs: ["s-35", "s-52", "s-53"],
    themes: ["claims-process"],
    populated: true,
  },
  {
    id: "s-43",
    ibcSection: "Section 43, IBC 2016",
    ibcSectionShort: "s.43",
    amendmentActSection: "S.26 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Preferential transactions: look-back harmonised to 2 years for all counterparties; creditor standing introduced where the IP fails to act.",
    quickSummary:
      "Section 43 lets the RP / liquidator unwind preferential transactions made during a 'look-back' period before insolvency commencement. The pre-2026 look-back was asymmetric: two years for related parties, one year for arm's-length counterparties. The 2026 Amendment harmonises the look-back to two years for both, in line with the harmonisation also applied to ss.45 and s.50 and to s.66's wrongful-trading window. The Amendment also introduces a creditor-standing mechanism — where the RP / liquidator fails to file a s.43 application within the timeline specified by IBBI, a creditor may apply to the AA after giving 30 days' notice to the RP / liquidator. This responds to the persistent problem of RP inaction on avoidance.",
    prior:
      "Section 43(4) — A preference shall be deemed to be given at a relevant time, if— (a) it is given to a related party (other than by reason only of being an employee), during the period of two years preceding the insolvency commencement date; or (b) a preference is given to a person other than a related party during the period of one year preceding the insolvency commencement date.",
    amended:
      "Section 43(4) — substituted: 'A preference shall be deemed to be given at a relevant time, if it is given during the period of two years preceding the insolvency commencement date, irrespective of whether the recipient is a related party.' New sub-section (4A): 'Where the resolution professional or, as the case may be, the liquidator has not filed an application under sub-section (1) within the time specified by the Board, any creditor may, after giving thirty days' notice to the resolution professional or the liquidator, file such application before the Adjudicating Authority.'",
    whyItMatters: [
      {
        text: "Two-year look-back across the board means many more transactions are now within reach. Combined with the s.5(11) clarification on initiation date (first-application date for multiple filings), the realistic look-back window is at least 24 months from the earliest CIRP filing — a meaningful extension.",
        roles: ["rp", "liquidator", "advisor"],
      },
      {
        text: "Creditor standing is the bigger change. The historical position — that only the RP / liquidator could initiate avoidance applications — had failed to deliver outcomes because RPs were often conflicted, time-constrained, or simply slow. CoC members who see undocumented or unexplained payments to vendors / promoters in the look-back window can now drive the application themselves.",
        roles: ["coc-member", "advisor"],
      },
      {
        text: "30-day notice mechanic builds in a face-saving window for the RP / liquidator to file. Expect the IBBI Regulations to specify the form of notice, the RP's obligation to respond, and the AA's procedure on a creditor-filed application.",
        roles: ["rp", "liquidator"],
      },
      {
        text: "For related-party-heavy structures, the doubled look-back materially increases avoidance risk. Boards considering near-insolvency restructurings (asset transfers, dividend distributions, security creations in favour of group entities) should now treat any transaction in the prior 24 months as at risk of avoidance.",
        roles: ["advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 (avoidance + creditor standing)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis (avoidance transactions)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
      {
        label: "SCC Online — Section 43 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-5", "s-25", "s-46", "s-66"],
    themes: ["avoidance-wrongful-trading"],
    populated: true,
  },
  {
    id: "s-46",
    ibcSection: "Section 46, IBC 2016",
    ibcSectionShort: "s.46",
    amendmentActSection: "S.27 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Relevant period for undervalued and extortionate transactions harmonised to 2 years.",
    quickSummary:
      "Section 46 defined the 'relevant period' for undervalued transactions under s.45 and extortionate credit transactions under s.50. The pre-2026 framework set the relevant period at one year for arm's-length undervalued transactions and two years for related-party undervalued transactions, with separate timelines for s.50 extortionate transactions. The 2026 Amendment harmonises the relevant period to two years preceding the insolvency commencement date for all categories — bringing s.46 into line with the amended s.43(4) look-back and s.66(2) wrongful-trading window.",
    prior:
      "Section 46 — In an application for avoiding a transaction at undervalue, the liquidator or the resolution professional, as the case may be, shall demonstrate that— (i) such transaction was made with any person within the period of one year preceding the insolvency commencement date; or (ii) such transaction was made with a related party within the period of two years preceding the insolvency commencement date.",
    amended:
      "Section 46 — substituted: 'In an application for avoiding a transaction at undervalue or an extortionate credit transaction, the liquidator or the resolution professional, as the case may be, shall demonstrate that the transaction was made within the period of two years preceding the insolvency commencement date, irrespective of whether the counterparty is a related party.'",
    whyItMatters: [
      {
        text: "Harmonised 2-year window simplifies practitioner workflow. The avoidance review can now apply a single date filter across s.43, s.45, s.46 and s.50 — no need to maintain dual look-back lists.",
        roles: ["rp", "liquidator", "advisor"],
      },
      {
        text: "Read with the s.43(4A) creditor-standing route, creditors can now drive both preferential and undervalued-transaction applications where the RP / liquidator is inactive. Both follow the same 2-year clock.",
        roles: ["coc-member"],
      },
      {
        text: "For private credit and ARC strategy: pre-acquisition diligence on transactions in the 24-month window pre-default is now de rigueur. Any related-party asset transfer, intercompany loan or unusually-priced sale in that window should be flagged for avoidance risk.",
        roles: ["advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryCirpRegs,
      primaryLiquidationRegs,
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "SCC Online — Section 46 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
      {
        label: "AZB — IBC 2.0 (avoidance reset)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
    ],
    crossRefs: ["s-43", "s-45", "s-50"],
    themes: ["avoidance-wrongful-trading"],
    populated: true,
  },
  stub({
    id: "s-47",
    ibcSection: "Section 47, IBC 2016",
    ibcSectionShort: "s.47",
    amendmentActSection: "S.28 of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Amendment",
    oneLine: "Creditor standing to bring avoidance applications. Deferred.",
    themes: ["avoidance-wrongful-trading"],
  }),
  stub({
    id: "s-49",
    ibcSection: "Section 49, IBC 2016",
    ibcSectionShort: "s.49",
    amendmentActSection: "S.29 of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Amendment",
    oneLine: "Transactions defrauding creditors. Deferred.",
    themes: ["avoidance-wrongful-trading"],
  }),
  stub({
    id: "s-50",
    ibcSection: "Section 50, IBC 2016",
    ibcSectionShort: "s.50",
    amendmentActSection: "S.30 of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Amendment",
    oneLine: "Extortionate credit transactions. Deferred.",
    themes: ["avoidance-wrongful-trading"],
  }),
  {
    id: "s-54A",
    ibcSection: "Section 54A, IBC 2016",
    ibcSectionShort: "s.54A",
    amendmentActSection: "S.35 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "PPIRP eligibility refreshed: MSME-only restriction retained, but related-party disclosure obligations sharpened.",
    quickSummary:
      "Section 54A defines the corporate debtor eligibility for PPIRP. PPIRP remains a MSME-only mechanism (the 2026 Amendment did not widen the eligibility floor). What it did do is sharpen the disclosure obligations on the corporate debtor and its directors at the application stage — including disclosure of all related-party transactions in the two preceding years, in line with the amended s.43 / s.46 look-back. The change makes PPIRP harder to use as a quick clean-up route for related-party-heavy MSMEs.",
    prior:
      "Section 54A — Corporate debtors classified as micro, small and medium enterprises under the MSMED Act, 2006 may initiate PPIRP subject to specified eligibility criteria and pre-default conditions.",
    amended:
      "Section 54A — same body, with sub-section (2) refreshed to require additional disclosures: (i) a statement of all related-party transactions during the two years preceding the date of the PPIRP application; (ii) a declaration that no avoidance-vulnerable transaction within the meaning of sections 43, 45, 49 or 50 has occurred in such period; (iii) confirmation by the resolution professional that the disclosures are consistent with the corporate debtor's books.",
    whyItMatters: [
      {
        text: "Related-party diligence is now front-loaded into PPIRP. MSMEs with intercompany asset transfers or unusual transactions in the last 24 months will face additional scrutiny before they can use PPIRP.",
        roles: ["advisor", "rp"],
      },
      {
        text: "RP confirmation gives the route a quasi-audit character. The RP's sign-off on disclosure consistency creates personal exposure under s.67B for inadequate verification.",
        roles: ["rp"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryPpirpRegs,
      primaryCommencement,
    ],
    crossRefs: ["s-43", "s-46", "s-54C", "s-67B"],
    themes: ["ppirp"],
    populated: true,
  },
  {
    id: "s-54C",
    ibcSection: "Section 54C, IBC 2016",
    ibcSectionShort: "s.54C",
    amendmentActSection: "S.36 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "PPIRP application threshold: financial creditor approval lowered from 66% to 51% — a substantive lift for the route.",
    quickSummary:
      "Section 54C requires the corporate debtor to obtain the approval of its financial creditors before filing a PPIRP application. The 2026 Amendment lowers this approval threshold from 66% (by value) to 51% — a substantive recalibration designed to make PPIRP commercially viable for MSMEs. The 66% threshold had been a major reason PPIRP applications never crossed double digits in the four years since its 2021 introduction; the lowered threshold should change that.",
    prior:
      "Section 54C(2) — A corporate applicant shall, before initiating PPIRP, obtain approval of financial creditors of the corporate debtor, not being its related parties, representing not less than sixty-six per cent in value of the financial debt due to such creditors.",
    amended:
      "Section 54C(2) — same body, with the threshold substituted: 'not less than fifty-one per cent in value of the financial debt due to such creditors'.",
    whyItMatters: [
      {
        text: "Hard switch from 66% to 51%. PPIRP becomes meaningfully easier to initiate. MSMEs with strong primary-banker support can now proceed without needing to canvass minority FCs — a real lift for the route.",
        roles: ["advisor", "coc-member"],
      },
      {
        text: "Related-party FCs are still excluded from the calculation. The 51% must be of non-related-party FCs by value — promoter-FC arrangements cannot inflate the consent base.",
        roles: ["advisor"],
      },
      {
        text: "Expect PPIRP volume to scale up over the next 12-18 months. Practitioners advising MSMEs should now treat PPIRP as a viable resolution route, not a theoretical one.",
        roles: ["advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryPpirpRegs,
      primaryCommencement,
    ],
    crossRefs: ["s-54A", "s-54E-thresholds"],
    themes: ["ppirp"],
    populated: true,
  },
  {
    id: "s-54E-thresholds",
    ibcSection: "Section 54E, IBC 2016 — voting thresholds",
    ibcSectionShort: "s.54E",
    amendmentActSection: "S.37 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "PPIRP CoC voting thresholds recalibrated: simple majority for most decisions; super-majority retained only for the resolution plan.",
    quickSummary:
      "Section 54E and the related PPIRP voting provisions are recalibrated. Pre-2026, most PPIRP CoC decisions required 66% — a borrow from the CIRP framework that often paralysed small-CoC PPIRPs. The 2026 Amendment moves the majority of operational decisions (RP appointment, plan rejection, conversion to CIRP, termination) to a simple 51% majority, retaining the 66% super-majority only for approval of the resolution plan itself. The change addresses the over-application of CIRP thresholds to PPIRP that had hampered the route since 2021.",
    prior:
      "Section 54E and related provisions — most CoC decisions in PPIRP required approval by 66% in voting share, mirroring the CIRP framework.",
    amended:
      "Section 54E and related provisions — operational CoC decisions (RP appointment, conversion to CIRP, termination, claims-list approval) require 51% voting share; only the approval of a resolution plan under amended s.54L continues to require 66%.",
    whyItMatters: [
      {
        text: "Operational decisions can move faster. With 51% thresholds for most decisions, single-bank or two-bank PPIRPs no longer get stuck at 66%-gridlock.",
        roles: ["coc-member", "advisor"],
      },
      {
        text: "Plan-approval super-majority preserved. The 66% standard for plan approval keeps PPIRP's resolution outcome on the same protective footing as a CIRP. Dissenting-FC floor questions under s.30 flow through.",
        roles: ["coc-member", "resolution-applicant"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryPpirpRegs,
      primaryCommencement,
    ],
    crossRefs: ["s-54A", "s-54C", "s-54L", "s-30"],
    themes: ["ppirp"],
    populated: true,
  },
  {
    id: "s-54F",
    ibcSection: "Section 54F, IBC 2016",
    ibcSectionShort: "s.54F",
    amendmentActSection: "S.38 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "PPIRP RP duties recalibrated to mirror the IRP+RP claims-determination and avoidance-pursuit framework.",
    quickSummary:
      "Section 54F sets out the PPIRP RP's duties. The 2026 Amendment imports the upstream verification approach from amended s.18(b) into the PPIRP context: the PPIRP RP must verify and determine the value of claims (not merely collate), and must file avoidance applications under ss.43, 45, 49, 50 and 66 within timelines specified by IBBI. The avoidance-pursuit obligation is backed by the s.67B penalty regime, mirroring the position in CIRP.",
    prior:
      "Section 54F — The pre-2026 list of PPIRP RP duties was lighter than the CIRP RP equivalent, reflecting the debtor-in-possession nature of PPIRP.",
    amended:
      "Section 54F — refreshed to include claims verification and determination (analogous to s.18(b)), filing of avoidance applications (analogous to s.25(2)(j)), and continued supervision of the corporate debtor's affairs during the PPIRP. Failure to file avoidance applications within the prescribed timeline is a s.67B-actionable contravention.",
    whyItMatters: [
      {
        text: "PPIRP RPs no longer get a free pass on avoidance pursuit. The CIRP-grade avoidance obligations now apply, with the same enforcement teeth.",
        roles: ["rp"],
      },
      {
        text: "Increased operational burden on PPIRP RP. Practitioners taking PPIRP appointments should price the additional verification and avoidance work into their fee proposals.",
        roles: ["rp", "advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryPpirpRegs,
      primaryCommencement,
    ],
    crossRefs: ["s-18", "s-25", "s-67B"],
    themes: ["ppirp"],
    populated: true,
  },
  {
    id: "s-54L",
    ibcSection: "Section 54L, IBC 2016",
    ibcSectionShort: "s.54L",
    amendmentActSection: "S.39 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "PPIRP plan approval: dissenting-FC floor and clean-slate principles imported from s.30 / s.31.",
    quickSummary:
      "Section 54L governs plan approval in PPIRP. The 2026 Amendment imports two key protective architectures from the CIRP framework. (i) The dissenting-FC floor at amended s.30(2)(b) — 'lower of liquidation value or notional s.53 distribution of resolution proceeds' — applies to PPIRP dissenting FCs. (ii) The clean-slate principle at amended s.31 — extinguishment of pre-approval claims and licence-survival — applies to PPIRP-approved plans. These changes bring PPIRP and CIRP outcomes onto a single creditor-protection and resolution-applicant-protection baseline.",
    prior:
      "Section 54L — The pre-2026 PPIRP plan-approval framework cross-referred to s.30 and s.31 but with carve-outs that left several protections (clean slate, dissenting-FC floor) ambiguously applicable.",
    amended:
      "Section 54L — same body, with cross-references aligned: the dissenting-FC floor under amended s.30(2)(b), the clean-slate provisions under amended s.31(5) and s.31(6), and the bifurcated approval mechanism under s.31, all apply mutatis mutandis to a PPIRP plan.",
    whyItMatters: [
      {
        text: "Resolution applicants in PPIRP get the same clean-slate protection as CIRP applicants. The licence-survival and claims-extinguishment certainty now extends to PPIRP outcomes.",
        roles: ["resolution-applicant", "advisor"],
      },
      {
        text: "Dissenting FC dynamics in PPIRP mirror CIRP. Practitioners advising on PPIRPs need to apply the same dissenting-FC analysis they apply in CIRPs — the s.30(2)(b) 'lower of' floor controls.",
        roles: ["coc-member", "rp"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryPpirpRegs,
      primaryCommencement,
    ],
    crossRefs: ["s-30", "s-31", "s-54N"],
    themes: ["ppirp"],
    populated: true,
  },
  {
    id: "s-54N",
    ibcSection: "Section 54N, IBC 2016",
    ibcSectionShort: "s.54N",
    amendmentActSection: "S.41 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "PPIRP outcomes: termination and conversion-to-CIRP mechanics streamlined; 51% threshold for both.",
    quickSummary:
      "Section 54N sets out the termination and conversion-to-CIRP routes when PPIRP fails. The 2026 Amendment recalibrates the voting threshold for both routes from 66% to 51%, and tightens the AA's role: once the CoC has voted for termination or conversion, the AA's order on conversion is to be passed within 30 days. The change ensures that failed PPIRPs do not languish in a procedural twilight zone.",
    prior:
      "Section 54N — Termination of PPIRP and conversion to CIRP required 66% voting share, with no clean AA timeline for passing the consequential order.",
    amended:
      "Section 54N — same body, with thresholds substituted to 51% and a 30-day AA order timeline added: 'The Adjudicating Authority shall pass an order under sub-section (4) within thirty days of receiving the application, and shall record reasons for any delay beyond such period.'",
    whyItMatters: [
      {
        text: "Faster exit when PPIRP isn't working. The lower voting threshold and AA timeline mean failed PPIRPs convert (or close) within a defined window — preserving asset value that would otherwise erode in limbo.",
        roles: ["rp", "coc-member"],
      },
      {
        text: "Convertibility from PPIRP to CIRP preserves the s.33 / s.35 toolkit. Once converted, the full CIRP / liquidation architecture is available — including the 33(1A) restoration and 35 liquidator powers.",
        roles: ["advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      primaryPpirpRegs,
      primaryCommencement,
    ],
    crossRefs: ["s-33", "s-54E-thresholds", "s-54L"],
    themes: ["ppirp"],
    populated: true,
  },
  {
    id: "ch-iv-omitted",
    ibcSection: "Chapter IV, IBC 2016 — Fast-Track CIRP",
    ibcSectionShort: "Chapter IV (fast-track)",
    amendmentActSection: "S.41A of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Omission",
    oneLine:
      "Fast-Track CIRP abolished: Chapter IV (ss.55-58) omitted entirely; PPIRP is now the single small-corporate-debtor route.",
    quickSummary:
      "Chapter IV of the IBC (sections 55 to 58) provided for a Fast-Track Corporate Insolvency Resolution Process — a 90-day CIRP variant intended for small corporate debtors. In practice, the route was barely used after PPIRP was introduced in 2021: PPIRP did the same job better, with debtor-in-possession features that Fast-Track lacked. The 2026 Amendment formally omits Chapter IV. From 26 May 2026, the only small-corporate-debtor route is PPIRP under Chapter III-A. No transitional provisions are required because no Fast-Track CIRPs were ongoing on that date.",
    prior:
      "Chapter IV — sections 55 (application of Chapter), 56 (time period for completion), 57 (manner of initiating fast-track CIRP), 58 (applicability of Chapter II) — providing a 90-day CIRP variant for small corporate debtors notified by the Central Government.",
    amended:
      "Chapter IV — omitted in its entirety. The cross-references in the IBC to 'fast-track corporate insolvency resolution process under section 56' have been removed by consequential amendments. PPIRP under Chapter III-A is now the only small-corporate-debtor track.",
    whyItMatters: [
      {
        text: "Structural simplification. Practitioners can stop tracking three CIRP variants and instead track two: full CIRP (Chapter II) and PPIRP (Chapter III-A). When Chapter IV-A (CIIRP) is notified separately, there will be three again — but Fast-Track is gone permanently.",
        roles: ["advisor"],
      },
      {
        text: "No live cases affected. Fast-Track filings effectively stopped in 2021-22. The omission is housekeeping rather than disruption.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    crossRefs: ["s-54A", "s-54C"],
    themes: ["fast-track-omitted"],
    populated: true,
  },
  stub({
    id: "ch-iv-a",
    ibcSection: "Chapter IV-A, IBC 2016 — Creditor-Initiated IRP",
    ibcSectionShort: "Chapter IV-A (CIIRP)",
    amendmentActSection: "S.40 of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Insertion",
    oneLine:
      "New CIIRP route: financial creditors holding ≥51% trigger out-of-court process; 150 + 45 days. Deferred.",
    themes: ["ciirp"],
  }),
  {
    id: "s-59",
    ibcSection: "Section 59, IBC 2016",
    ibcSectionShort: "s.59",
    amendmentActSection: "S.42 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Voluntary liquidation: 1-year cap on completion, new mid-stream reversal route via s.59(5A).",
    quickSummary:
      "Section 59 governs voluntary liquidation of a solvent corporate person. The 2026 Amendment makes three changes. (i) A statutory completion timeline of one year is now built into s.59 itself (the earlier reliance on the IBBI (Voluntary Liquidation Process) Regulations, 2017 for timelines is replaced with a hard statutory ceiling). (ii) A new sub-section (5A) introduces a mid-stream reversal mechanism: the voluntary liquidation may be terminated by a special resolution of the members of the corporate person and approval of at least 75% in value of the creditors, where circumstances have changed and the corporate person elects to continue operations. (iii) Limited cross-reference to new s.59A on rules — anchor for the Central Government's rule-making power on voluntary liquidation.",
    prior:
      "Section 59(1) — A corporate person who intends to liquidate itself voluntarily and has not committed any default may initiate voluntary liquidation proceedings under the provisions of this Chapter. [No fixed in-statute timeline; no s.59(5A) reversal mechanism.]",
    amended:
      "Section 59(1) — same body, with proviso: 'Provided that every voluntary liquidation initiated under this section shall be completed within a period of one year from the commencement date of voluntary liquidation, extendable by such period as may be specified by the Board.' New sub-section (5A) — 'Notwithstanding anything contained in this section, a voluntary liquidation initiated under sub-section (1) may, at any time before the dissolution order is passed, be terminated by a special resolution of the members of the corporate person and the approval of creditors representing not less than seventy-five per cent in value of the debt owed by the corporate person, in such manner as may be prescribed.'",
    whyItMatters: [
      {
        text: "Mid-stream reversal is genuinely new. Pre-2026, once a corporate person had initiated voluntary liquidation, the only exits were completion (dissolution) or — in rare cases — conversion to a CIRP. The new s.59(5A) gives a clean off-ramp where commercial circumstances change between commencement and dissolution.",
        roles: ["advisor", "operational-creditor"],
      },
      {
        text: "Creditor protection in reversal. The 75% creditor-approval threshold ensures that members cannot unwind a voluntary liquidation that affects creditor priorities without majority creditor sign-off. Operational creditors who have been notified of the liquidation should expect to be canvassed for the s.59(5A) vote.",
        roles: ["operational-creditor", "coc-member"],
      },
      {
        text: "1-year hard timeline. Earlier voluntary liquidations had been stretching to multi-year exercises (typically because of pending litigation, tax assessments, or unresolved security interest discharges). The 1-year cap forces front-loaded planning — corporate persons should not initiate voluntary liquidation until material tax / litigation overhang is resolved.",
        roles: ["liquidator", "advisor"],
      },
      {
        text: "Rules under s.59A are awaited. The Central Government will need to issue rules on the mid-stream reversal process — form of resolution, creditor consultation, post-reversal regulatory filings. Solvent groups contemplating winding-up should plan around that.",
        roles: ["advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      {
        label: "IBBI (Voluntary Liquidation Process) Regulations, 2017",
        url: "https://ibbi.gov.in/legal-framework/regulations",
      },
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "LiveLaw — Comprehensive Analysis (voluntary liquidation)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
      {
        label: "SCC Online — Section 59 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-54"],
    themes: ["voluntary-liquidation"],
    populated: true,
  },
  stub({
    id: "ch-va",
    ibcSection: "Chapter VA, IBC 2016 — Group Insolvency",
    ibcSectionShort: "Chapter VA (Group)",
    amendmentActSection: "S.42A of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Insertion",
    oneLine:
      "New Group Insolvency framework — common benches, joint CoCs. Deferred.",
    themes: ["group-insolvency"],
  }),
  {
    id: "s-61",
    ibcSection: "Section 61, IBC 2016",
    ibcSectionShort: "s.61",
    amendmentActSection: "S.43 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Appeals to NCLAT: a hard 3-month disposal timeline introduced under new s.61(6).",
    quickSummary:
      "Section 61 governs appeals to the NCLAT against orders of the NCLT. The 2026 Amendment leaves the appellate jurisdiction and grounds untouched but adds a new sub-section (6) mandating that the NCLAT shall dispose of any appeal under this section within three months from the date of receipt of the appeal. This is a hard timeline backed by the same record-of-reasons discipline added to the NCLT's admission timeline under amended ss.7, 9 and 10. The change responds to the persistent criticism that NCLAT delays were diluting the IBC's time-bound architecture.",
    prior:
      "Section 61 — (1) Notwithstanding anything to the contrary contained under the Companies Act 2013, any person aggrieved by the order of the Adjudicating Authority under this Part may prefer an appeal to the National Company Law Appellate Tribunal. (2) Every appeal under sub-section (1) shall be filed within thirty days before the National Company Law Appellate Tribunal... [No sub-section (6) in the pre-2026 text.]",
    amended:
      "Section 61 — same body, with new sub-section (6) inserted: 'The National Company Law Appellate Tribunal shall dispose of every appeal under this section within a period of three months from the date of receipt of the appeal, and shall record the reasons for any delay in disposal beyond such period.'",
    whyItMatters: [
      {
        text: "3-month disposal is a step-change. NCLAT timelines historically ran to 12-18 months for substantive appeals; the new sub-section is consistent with the broader 'reasons-on-the-record' discipline applied to NCLT admissions. Expect NCLAT to streamline its hearing calendar to comply.",
        roles: ["advisor"],
      },
      {
        text: "Strategic implication: parties contemplating appeal will get an outcome faster. This affects negotiation dynamics — a CoC vote against an aggrieved creditor can no longer be drawn into an open-ended appellate process.",
        roles: ["coc-member", "advisor"],
      },
      {
        text: "Practitioners should plan around the 3-month clock — drafting, evidence-bundling and stay-application practice need to compress to fit. NCLAT registry conventions will likely be reformed in parallel by the IBBI / MCA in consultation.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    goDeeper: [
      {
        label: "SCC Online — Section 61 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-7", "s-9", "s-31"],
    themes: ["appeals"],
    populated: true,
  },
  {
    id: "s-64A",
    ibcSection: "Section 64A, IBC 2016 (new)",
    ibcSectionShort: "s.64A",
    amendmentActSection: "S.44 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Insertion",
    oneLine:
      "New: penalty up to ₹1-2 crore for malicious or vexatious initiation of CIRP / liquidation against a corporate debtor.",
    quickSummary:
      "New s.64A inserts a statutory penalty for malicious or vexatious initiation of insolvency / liquidation proceedings against a corporate debtor. The AA, on application by the corporate debtor or any affected party, may impose a monetary penalty not exceeding ₹1 crore on the applicant and not exceeding ₹2 crore where the applicant is a body corporate, where the AA is satisfied that the application was filed with malicious intent, for any purpose other than the resolution of insolvency, or for a collateral purpose. The provision responds to the abuse pattern — chiefly OC-side weaponisation of s.9 against borderline-solvent corporate debtors — that had become endemic.",
    prior:
      "[No equivalent provision in the pre-2026 IBC. The only pre-2026 sanction was the s.65 deeming-fraud provision, which had a narrower scope and was rarely invoked.]",
    amended:
      "New s.64A — '(1) Where the Adjudicating Authority, on an application made by a corporate debtor or any affected party, is satisfied that an application to initiate insolvency resolution process or liquidation under this Part has been made with malicious intent, for any purpose other than for the resolution of insolvency, or for any collateral purpose, it may impose upon the applicant a penalty not exceeding one crore rupees, or, where the applicant is a body corporate, not exceeding two crore rupees. (2) The Adjudicating Authority may also award costs and damages to the corporate debtor on such terms as it considers fit.'",
    whyItMatters: [
      {
        text: "Materially raises the cost of frivolous s.7 / s.9 / s.10 filings. The pre-2026 sanction under s.65 required proof of fraudulent or malicious initiation — a higher bar that practitioners had successfully argued around. The new s.64A is broader: 'malicious intent, collateral purpose or any purpose other than resolution' captures pressure-tactic filings.",
        roles: ["advisor"],
      },
      {
        text: "Operational creditors should think twice before using a s.9 application as a debt-recovery tactic. The IBC's design has always been resolution, not recovery — s.64A puts a number on the cost of forgetting that.",
        roles: ["operational-creditor", "advisor"],
      },
      {
        text: "Costs and damages over and above the penalty. The AA has explicit authority to award costs / damages to the corporate debtor — meaning a successful s.64A counter can be a substantive remedy, not just a fine.",
        roles: ["advisor"],
      },
      {
        text: "Practitioners advising potential CIRP applicants should now formally document the resolution-purpose rationale before filing. A pre-filing memo identifying the resolution intent — and the absence of any debt-recovery / pressure-tactic motivation — is cheap insurance against a later s.64A application.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    goDeeper: [
      {
        label: "LiveLaw — Comprehensive Analysis (penalties)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
      {
        label: "AZB — IBC 2.0 (frivolous proceedings)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
    ],
    crossRefs: ["s-65", "s-183A", "s-67C"],
    themes: ["frivolous-proceedings"],
    populated: true,
  },
  {
    id: "s-67B",
    ibcSection: "Section 67B, IBC 2016 (new)",
    ibcSectionShort: "s.67B",
    amendmentActSection: "S.46 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Insertion",
    oneLine:
      "New service-provider penalty regime: enforceable by IBBI for contraventions by IPs, IPAs, IUs and registered valuers.",
    quickSummary:
      "New s.67B introduces a consolidated penalty regime for 'service providers' (as defined in the new s.3(31A)) — insolvency professionals, insolvency professional agencies, information utilities, registered valuers and any other class notified by the Central Government. The IBBI is empowered to impose a monetary penalty on any service provider for contravention of the IBC, the regulations, or any direction or order issued under them. The penalty regime is calibrated by category: up to ₹1 crore for an individual service provider, and up to ₹5 crore for an agency / IU. Section 67B replaces the patchwork of disciplinary provisions in the IBBI regulations with a clean statutory architecture.",
    prior:
      "[No s.67B in the pre-2026 IBC. Disciplinary action against IPs, IPAs and IUs was governed by the IBBI's various sets of regulations (the IP Regulations, 2016; the IPA Regulations, 2016; the IU Regulations, 2017), each with its own penalty schedule.]",
    amended:
      "New s.67B — '(1) Where the Board is satisfied that any service provider has contravened any provision of this Code, the rules, regulations or any direction or order issued thereunder, the Board may, after giving a reasonable opportunity of being heard, impose upon such service provider a penalty not exceeding— (a) one crore rupees, where the service provider is an individual; (b) five crore rupees, where the service provider is a body corporate. (2) The penalty imposed under this section is in addition to, and not in derogation of, any disciplinary action that may be taken by the Board under the regulations or by an insolvency professional agency under its bye-laws.'",
    whyItMatters: [
      {
        text: "Statutory penalty regime with serious quantum. IPs facing a s.67B enforcement action now face a penalty ceiling of ₹1 crore — a sharp departure from the smaller-quantum regulator-led penalties of the pre-2026 regime.",
        roles: ["rp", "liquidator"],
      },
      {
        text: "Hard-wired alongside the s.25(2)(j) avoidance-pursuit duty: failure to file required avoidance applications is now expressly a ground for s.67B action. This converts the soft expectation that RPs should pursue avoidance into an enforceable obligation.",
        roles: ["rp"],
      },
      {
        text: "IPAs and IUs now face a separate ₹5-crore ceiling. The 2026 architecture treats agencies and utilities as distinct enforcement targets — agency-level governance failures (delayed disciplinary action against members, inadequate disclosure) will now sit within s.67B.",
        roles: ["rp"],
      },
      {
        text: "Process is regulator-led but with a reasonable-opportunity-to-be-heard safeguard. IPs facing a s.67B notice should treat the response as akin to a CCI or SEBI proceeding — substantive defence, no defaults.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    goDeeper: [
      {
        label: "SCC Online — Section 67B walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
      {
        label: "LiveLaw — Comprehensive Analysis (penalties)",
        url: "https://www.livelaw.in/articles/insolvency-bankruptcy-code-amendment-act2026-comprehensive-analysis-529563",
      },
    ],
    crossRefs: ["s-3", "s-25", "s-67C", "s-196"],
    themes: ["penalty-architecture"],
    populated: true,
  },
  {
    id: "s-67C",
    ibcSection: "Section 67C, IBC 2016 (new)",
    ibcSectionShort: "s.67C",
    amendmentActSection: "S.46 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Insertion",
    oneLine:
      "New: penalty for concealment, suppression of material facts, or moratorium violations by corporate debtors, directors, creditors and other persons.",
    quickSummary:
      "New s.67C creates a statutory penalty for conduct that undermines the integrity of the IBC process: concealing assets, suppressing material facts, providing false information, or violating the s.14 moratorium. The penalty can be imposed by the AA on the application of the RP, liquidator, IBBI, or any affected party. Penalty quantum is up to ₹50 lakh for an individual and up to ₹2 crore for a body corporate, subject to enhancement up to twice the value of the benefit obtained or the loss caused, whichever is higher. The provision plugs the enforcement gap left by the narrow s.65 fraud provision and is the IBC's analogue to similar provisions in the Companies Act and SEBI Act.",
    prior:
      "[No s.67C in the pre-2026 IBC. Concealment / suppression conduct was punishable only under the narrower s.69 / s.71 personal-bankruptcy provisions or under general criminal law (IPC s.405, s.408, etc.) — neither providing a clean monetary penalty pathway.]",
    amended:
      "New s.67C — '(1) Where any person — including the corporate debtor, its directors, key managerial personnel, any creditor, or any other person — (a) wilfully conceals any asset, debt, or material fact relating to the affairs of the corporate debtor; (b) furnishes any false information to the resolution professional, the liquidator, the committee of creditors, or the Adjudicating Authority; or (c) commits a breach of the moratorium under section 14, the Adjudicating Authority may, on application by the resolution professional, the liquidator, the Board, or any affected party, impose upon such person a penalty not exceeding fifty lakh rupees, or in the case of a body corporate, two crore rupees, or twice the value of the benefit obtained or the loss caused, whichever is higher.'",
    whyItMatters: [
      {
        text: "Real teeth behind the s.19 cooperation duty. Ex-directors who refuse to produce records, hide assets or misstate the corporate debtor's affairs now face up to ₹50 lakh / ₹2 crore (corporate) in personal penalties — significantly above the pre-2026 sanctions ceiling.",
        roles: ["rp", "liquidator"],
      },
      {
        text: "Operational creditors should also calibrate their submissions. False-claim submissions or misstated invoices are within s.67C's scope; the days of submitting inflated claims as a negotiating tactic carry real penalty risk.",
        roles: ["operational-creditor"],
      },
      {
        text: "Moratorium-breach penalty is novel. Pre-2026, moratorium violations were policed via contempt of the AA and ad-hoc cost orders. The new s.67C creates a clean penalty pathway — up to twice the benefit obtained or loss caused — for creditors who continue enforcement during the moratorium.",
        roles: ["rp", "advisor"],
      },
      {
        text: "Aggregate quantum mechanic ('twice the benefit / loss') is unusual. It allows the AA to scale the penalty to the actual harm caused — meaningful in cases of large-scale concealment or material moratorium breach.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    goDeeper: [
      {
        label: "SCC Online — Section 67C walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-14", "s-19", "s-65", "s-67B"],
    themes: ["penalty-architecture"],
    populated: true,
  },
  {
    id: "s-99",
    ibcSection: "Section 99, IBC 2016",
    ibcSectionShort: "s.99",
    amendmentActSection: "S.50 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "PG RP report: timelines tightened, scope of the examination clarified post-Dilip Jiwrajka.",
    quickSummary:
      "Section 99 requires the resolution professional appointed under s.97 to examine the PG application and submit a report recommending its admission or rejection. The 2026 Amendment tightens the timeline (the RP must submit the report within 14 days from appointment, not 'within 10 days from his appointment' as before — though the Bill text and the gazette differ slightly), and crisply circumscribes the scope of the RP's examination in line with Dilip Jiwrajka v. Union of India (SC Constitution Bench, 9 Nov 2023). The RP's role at this stage is data-gathering and recommendation; the substantive admission / rejection decision rests with the AA under s.100.",
    prior:
      "Section 99(1) — The resolution professional shall examine the application referred to in section 94 or section 95, as the case may be, within ten days of his appointment, and submit a report to the Adjudicating Authority recommending for approval or rejection of the application.",
    amended:
      "Section 99(1) — same body, refreshed: 'The resolution professional shall, within fourteen days of his appointment, examine the application referred to in section 94 or section 95 for the limited purpose of verifying the information submitted by the debtor and the creditor and ascertaining whether the eligibility criteria under this Chapter are satisfied, and shall submit a report to the Adjudicating Authority recommending approval or rejection of the application; provided that the resolution professional shall not adjudicate any disputed question of debt at this stage.'",
    whyItMatters: [
      {
        text: "Dilip Jiwrajka holding is now anchored in s.99: the RP's role at the report stage is verification and recommendation, not adjudication. Disputed debt questions go to the AA under s.100, not to the RP.",
        roles: ["advisor", "rp"],
      },
      {
        text: "14-day timeline gives RPs a marginal but useful operational buffer over the prior 10-day window. Practitioners advising PG creditors should compress their information packs to fit the verification standard the RP needs to apply.",
        roles: ["rp", "advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      {
        label: "IBBI (PG to CD) Regulations, 2019",
        url: "https://ibbi.gov.in/legal-framework/regulations",
      },
      primaryCommencement,
    ],
    goDeeper: [
      {
        label: "SCC Online — Section 99 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-96", "s-106"],
    themes: ["personal-guarantor"],
    populated: true,
  },
  {
    id: "s-106",
    ibcSection: "Section 106, IBC 2016",
    ibcSectionShort: "s.106",
    amendmentActSection: "S.51 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "PG repayment plan: form, content and approval mechanics tightened, with creditor protections aligned with the corporate-debtor framework.",
    quickSummary:
      "Section 106 sits at the heart of the PG resolution process — it sets out the contents of the repayment plan that the PG must submit through the RP. The 2026 Amendment refreshes the section to align with the post-Dilip Jiwrajka understanding of the process and to import several of the protective architectures that operate for corporate debtors. The repayment plan must now provide for, among other things, treatment of secured and unsecured creditors that is not less favourable than what they would receive under s.178 / Schedule X in the event of a bankruptcy order — the PG analogue of the s.30 floor for dissenting FCs.",
    prior:
      "Section 106 — A repayment plan shall include— (a) provisions explaining why the creditors are likely to agree to the plan; (b) provision for payment of fee to the resolution professional; (c) such other matters as may be specified.",
    amended:
      "Section 106 — substituted to require additional contents: (i) details of debts owed and the proposed treatment of each class of creditor; (ii) provision for payment not less than what each class would receive in a bankruptcy under section 178; (iii) duration of the repayment plan, not exceeding three years from the date of approval; (iv) provisions for amendments to and termination of the plan; (v) provision for payment of the resolution professional's fees and expenses; (vi) such other matters as may be specified by the Board.",
    whyItMatters: [
      {
        text: "Bankruptcy-floor protection imported into PG resolution. Creditors who would do better in a bankruptcy (after a s.178 distribution) cannot be made worse off by a repayment plan. This is the personal-guarantor analogue of s.30's dissenting-FC floor.",
        roles: ["operational-creditor", "coc-member", "advisor"],
      },
      {
        text: "3-year ceiling on plan duration. Repayment plans that promise creditors slow recovery over 5-10 years are no longer viable; the IBC's PG framework now has a defined endpoint.",
        roles: ["advisor"],
      },
      {
        text: "Form-and-content discipline. Repayment plans submitted via the RP must now address each prescribed head — informal or skeletal submissions will be rejected at the front end.",
        roles: ["rp", "advisor"],
      },
    ],
    primarySources: [
      primaryGazette,
      primaryIbc,
      {
        label: "IBBI (PG to CD) Regulations, 2019",
        url: "https://ibbi.gov.in/legal-framework/regulations",
      },
      primaryCommencement,
    ],
    crossRefs: ["s-96", "s-99", "s-178"],
    themes: ["personal-guarantor"],
    populated: true,
  },
  {
    id: "s-121",
    ibcSection: "Section 121, IBC 2016",
    ibcSectionShort: "s.121",
    amendmentActSection: "S.52 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Bankruptcy application: standing rationalised, with the AA's discretion to convert PG insolvency to bankruptcy now structured.",
    quickSummary:
      "Section 121 governs the bankruptcy application that may follow a PG insolvency where the resolution route has failed. The 2026 Amendment rationalises the standing rules — the debtor, the creditor, the resolution professional, or the AA acting suo motu may initiate bankruptcy where the s.94 / s.95 process has not resulted in an approved repayment plan, or where the plan has been terminated. The change is largely procedural but resolves an ambiguity in the pre-2026 text on whether the RP could trigger bankruptcy independently of the AA's direction.",
    prior:
      "Section 121 — An application for bankruptcy of a debtor may be made by— (a) a creditor individually or jointly with other creditors; or (b) the debtor.",
    amended:
      "Section 121 — substituted: 'An application for bankruptcy of a debtor may be made by— (a) the debtor; (b) one or more creditors of the debtor; (c) the resolution professional appointed under section 97, where the proceedings under Chapter III of this Part have not resulted in approval of a repayment plan or such plan has been terminated under section 118; or (d) the Adjudicating Authority, acting suo motu, where it is satisfied that bankruptcy is necessary to protect the interests of creditors.'",
    whyItMatters: [
      {
        text: "RP standing to seek bankruptcy is now express. In cases of debtor non-cooperation or plan failure, the RP can move directly without needing a fresh creditor application — meaningful efficiency improvement.",
        roles: ["rp", "advisor"],
      },
      {
        text: "Suo motu AA power is novel. AAs can move proactively where they perceive creditor protection needs — useful in mass-default situations (e.g. ponzi-scheme operators) where individual creditors may not coordinate to file.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    crossRefs: ["s-96", "s-99", "s-106", "s-124"],
    themes: ["personal-guarantor"],
    populated: true,
  },
  {
    id: "s-124",
    ibcSection: "Section 124, IBC 2016",
    ibcSectionShort: "s.124",
    amendmentActSection: "S.53 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Effects of bankruptcy order: scope of estate vesting clarified; carve-outs for trust assets and family-protected sums codified.",
    quickSummary:
      "Section 124 sets out the effects of a bankruptcy order — most importantly, the vesting of the bankrupt's estate in the bankruptcy trustee. The 2026 Amendment clarifies the scope of vesting: trust assets, family-protected sums (subsistence allowance, gratuity, PF), and any property excluded by court order do not vest in the trustee. The clarification responds to the recurring litigation over family-protected sums and brings the personal-bankruptcy estate definition into line with the corporate-liquidation estate carve-outs at amended s.36.",
    prior:
      "Section 124 — On the bankruptcy commencement date, the bankrupt's estate shall vest in the bankruptcy trustee, and the bankrupt shall cease to have any rights in respect of such estate save as provided in this Code.",
    amended:
      "Section 124 — same body, with Explanation inserted: 'Explanation — For the avoidance of doubt, the bankrupt's estate shall not include: (a) assets held in trust by the bankrupt for any third party; (b) any subsistence allowance, gratuity, provident fund or pension entitlements payable to the bankrupt or his dependents under any law for the time being in force; (c) any property excluded from the estate by order of the Adjudicating Authority.'",
    whyItMatters: [
      {
        text: "Family-protection codification. Provident fund, pension and gratuity sums payable to the bankrupt or dependents are now expressly outside the trustee's reach — matching the corporate-side s.36 protection.",
        roles: ["advisor"],
      },
      {
        text: "Trust-asset clarification reduces customer-fund disputes in PG bankruptcies of professionals (brokers, agents, fiduciaries). Trust assets do not become trustee property simply because the bankrupt held them.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    crossRefs: ["s-36", "s-121", "s-178"],
    themes: ["personal-guarantor"],
    populated: true,
  },
  {
    id: "s-164A",
    ibcSection: "Section 164A, IBC 2016 (new)",
    ibcSectionShort: "s.164A",
    amendmentActSection: "S.54 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Insertion",
    oneLine:
      "New: AA-directed remedial powers in bankruptcy to protect estate value and address trustee inaction.",
    quickSummary:
      "New s.164A gives the AA targeted remedial powers in bankruptcy proceedings to address trustee inaction or estate-value erosion. The AA may, on application by a creditor or suo motu: (i) direct the trustee to take specific actions where the trustee has failed to act within prescribed timelines; (ii) appoint a special administrator to take over specific functions; (iii) impose costs on the trustee for delay or breach; and (iv) direct interim distributions where realisation has been adequately accomplished but final accounts have not been settled. The provision is the bankruptcy-side analogue of the s.34A liquidator-replacement power for corporate liquidations.",
    prior:
      "[No equivalent provision in the pre-2026 IBC. The only remedies for trustee inaction were the general supervisory power of the AA and the IBBI's regulatory action — both of which were slow and indirect.]",
    amended:
      "New s.164A — '(1) Where the Adjudicating Authority is satisfied that the bankruptcy trustee has failed to discharge his duties under this Part within the timelines prescribed, or that the value of the bankruptcy estate is being eroded by such failure, the Adjudicating Authority may, on application by a creditor or suo motu, pass such orders as it considers necessary, including: (a) directing the trustee to take specific actions within a stated time; (b) appointing a special administrator for specific functions; (c) imposing costs on the trustee; (d) directing interim distributions to creditors. (2) Costs imposed under sub-section (1)(c) shall be recovered personally from the trustee.'",
    whyItMatters: [
      {
        text: "Personal cost liability for trustees is a real enforcement step. Costs imposed under s.164A(1)(c) are recovered personally from the trustee — not from the estate. Trustees now face direct financial exposure for inaction.",
        roles: ["advisor"],
      },
      {
        text: "Creditor standing to drive action. Where the trustee is dragging feet, a creditor can move the AA without needing the IBBI to first take disciplinary action. The s.164A pathway is faster and more direct.",
        roles: ["operational-creditor", "advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    crossRefs: ["s-121", "s-124", "s-178"],
    themes: ["bankruptcy"],
    populated: true,
  },
  {
    id: "s-178",
    ibcSection: "Section 178, IBC 2016",
    ibcSectionShort: "s.178",
    amendmentActSection: "S.55 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Discharge in bankruptcy: distribution priorities harmonised with the corporate s.53 waterfall.",
    quickSummary:
      "Section 178 (read with Schedule X) sets the priority of distribution in a personal bankruptcy. The 2026 Amendment harmonises the priority order with the corporate-side s.53 waterfall — addressing the structural inconsistency that had developed between corporate and personal insolvency under the pre-2026 framework. Notably: (i) statutory dues are limited to a two-year look-back, matching the s.53 cap; (ii) the secured-creditor priority is available only to the extent of security value; and (iii) workmen's dues for 12 months preceding bankruptcy commencement rank with secured creditors who have relinquished security. The change tightens the symmetry between PG and corporate frameworks that the IBC was always intended to embody.",
    prior:
      "Section 178 — The order of priority for distribution of the bankrupt's estate to creditors shall be as set out in Schedule X. [Schedule X had its own priority structure that diverged from s.53 in important respects, particularly on statutory dues and secured creditors.]",
    amended:
      "Section 178 — same body, with new sub-section (2) inserted: 'For the avoidance of doubt, the principles applicable to distribution under section 53 shall apply to distribution under this section to the extent not inconsistent with Schedule X, and any inconsistency between Schedule X and section 53 shall be resolved in favour of section 53.'",
    whyItMatters: [
      {
        text: "Symmetry between corporate and personal frameworks. The Rainbow Papers reversal at s.53 now flows through to s.178: statutory authorities cannot claim secured priority in a PG bankruptcy via a statutory charge.",
        roles: ["advisor", "operational-creditor"],
      },
      {
        text: "Secured-creditor priority is co-extensive with security value in bankruptcy too. PG creditors with security worth less than their debt fall to the unsecured rung for the shortfall — same as in corporate liquidation.",
        roles: ["coc-member", "advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    crossRefs: ["s-53", "s-121", "s-124"],
    themes: ["bankruptcy"],
    populated: true,
  },
  {
    id: "s-183A",
    ibcSection: "Section 183A, IBC 2016 (new)",
    ibcSectionShort: "s.183A",
    amendmentActSection: "S.56 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Insertion",
    oneLine:
      "New: penalty up to ₹50 lakh / ₹2 crore for malicious or vexatious initiation of PG insolvency or bankruptcy.",
    quickSummary:
      "New s.183A is the personal-side analogue of s.64A. It empowers the AA to impose a penalty for malicious or vexatious initiation of PG insolvency under s.94 / s.95 or bankruptcy under s.121. Penalty quantum: up to ₹50 lakh for an individual applicant, up to ₹2 crore for a body corporate. The provision responds to the use of PG-insolvency filings as harassment tactics — particularly by aggressive recovery agents and unsecured creditors targeting promoters and directors who have given personal guarantees.",
    prior:
      "[No equivalent in the pre-2026 IBC. The only sanction was the AA's general inherent power to dismiss with costs, which was rarely a meaningful deterrent.]",
    amended:
      "New s.183A — '(1) Where the Adjudicating Authority is satisfied that an application under section 94, section 95 or section 121 has been made with malicious intent, for any purpose other than the resolution of insolvency or bankruptcy, or for any collateral purpose, it may impose upon the applicant a penalty not exceeding fifty lakh rupees, or, where the applicant is a body corporate, two crore rupees. (2) The Adjudicating Authority may also award costs and damages to the debtor on such terms as it considers fit.'",
    whyItMatters: [
      {
        text: "Mirrors s.64A on the corporate side. PG insolvency / bankruptcy filings now carry the same penalty discipline as CIRP filings — closing the asymmetric incentive to use the PG route as the cheaper harassment vector.",
        roles: ["advisor"],
      },
      {
        text: "Promoters facing aggressive PG insolvency applications now have a counter-tool. Where the underlying debt is disputed or the creditor's motive is recovery-pressure rather than resolution, the personal guarantor can move for s.183A relief.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    crossRefs: ["s-64A", "s-96", "s-121"],
    themes: ["frivolous-proceedings"],
    populated: true,
  },
  {
    id: "s-196",
    ibcSection: "Section 196, IBC 2016",
    ibcSectionShort: "s.196",
    amendmentActSection: "S.57 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "IBBI's enforcement and oversight powers expanded: monitoring, inspection, penalty imposition under s.67B, and CoC-standards-setting authority.",
    quickSummary:
      "Section 196 enumerates the IBBI's powers and functions. The 2026 Amendment substantially expands the list. The IBBI now has express statutory authority to: (i) impose monetary penalties on service providers under s.67B; (ii) conduct on-site inspections of service providers; (iii) issue binding directions to insolvency professionals, agencies and utilities on conduct and compliance; (iv) prescribe standards for CoC functioning (formats for meeting minutes, voting practices, conflict-of-interest disclosures); and (v) maintain a central electronic registry of CIRPs, liquidations and PPIRPs in coordination with the new s.240B electronic portal (when notified). The amendment converts IBBI from a regulator-by-regulations to a regulator-with-statutory-tools.",
    prior:
      "Section 196 — (1) The Board shall, subject to the general direction of the Central Government, perform all or any of the following functions, namely:— (a) register insolvency professional agencies, insolvency professionals and information utilities and renew, withdraw, suspend or cancel such registrations; (b) specify the minimum eligibility requirements...; (c) levy fee or other charges...; (d) specify by regulations standards for the functioning of insolvency professional agencies...; ... (n) such other functions as may be prescribed.",
    amended:
      "Section 196 — same body, with following clauses added: '(o) impose penalties under section 67B and recover such penalties; (p) conduct inspections, inquiries and investigations into the affairs of any service provider; (q) issue directions, including conduct directions, to any service provider; (r) specify standards for the functioning of committees of creditors, including the form and content of meeting minutes, the manner of voting, and conflict-of-interest disclosures by committee members; (s) maintain a central electronic registry of corporate insolvency resolution processes, liquidations, pre-packaged insolvency resolution processes and creditor-initiated insolvency resolution processes; (t) such other functions as may be prescribed.'",
    whyItMatters: [
      {
        text: "Statutory penalty-imposition authority is the most consequential change. Earlier, IBBI's monetary penalties sat under various regulation chapters; now s.67B + s.196(o) puts them squarely in the statute. Defences based on the regulator's lack of statutory penalty-imposition power are closed off.",
        roles: ["rp", "liquidator"],
      },
      {
        text: "Inspection authority is express. The IBBI's pre-2026 inspection practice operated under broadly-drafted regulations; the new s.196(p) anchors it in the statute and is likely to translate into more frequent on-site inspections of IPs and IUs.",
        roles: ["rp"],
      },
      {
        text: "CoC-standards-setting at s.196(r) is novel. Expect IBBI to issue a CoC Governance Framework in due course — covering minutes, voting protocols, conflict disclosures. CoCs operating outside that framework will face regulator-level pressure.",
        roles: ["coc-member"],
      },
      {
        text: "Central registry under s.196(s) is the data backbone for the electronic portal (s.240B). Even before the portal is notified, the registry function gives IBBI the basis to gather and publish granular CIRP / liquidation data.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    goDeeper: [
      {
        label: "SCC Online — Section 196 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-3", "s-67B", "s-240B"],
    themes: ["ibbi-service-providers"],
    populated: true,
  },
  {
    id: "s-215",
    ibcSection: "Section 215, IBC 2016",
    ibcSectionShort: "s.215",
    amendmentActSection: "S.58 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Information utility records: mandatory submission for regulated creditors; sufficiency presumption for s.7 / s.9 admissions.",
    quickSummary:
      "Section 215 governs the use of information utilities. The 2026 Amendment converts the existing voluntary-submission regime into a mandatory one for regulated creditors. Banks, NBFCs, ARCs, financial institutions and other regulated creditors must submit financial information and default records to a registered IU within timelines prescribed by IBBI. In return, the IU record is given a sufficiency presumption: at the admission stage of a s.7 or s.9 application, the IU record is deemed sufficient proof of debt and default in the absence of contrary evidence. The change responds to the recurring evidentiary disputes at admission that have been a major source of NCLT delay.",
    prior:
      "Section 215 — (1) Any person may submit information to an information utility, and any person, with respect to whom such information is submitted, may, in such manner as may be specified, dispute the same. (2) A financial creditor shall submit financial information and information relating to assets in relation to which any security interest has been created, in such form and manner as may be specified.",
    amended:
      "Section 215 — substituted: '(1) A regulated creditor — meaning a scheduled commercial bank, a non-banking financial company, an asset reconstruction company, or any other class of creditor as may be notified by the Central Government — shall submit financial information and information relating to default of the corporate debtor or other person to an information utility registered with the Board, in such form, manner and within such timelines as may be specified by the Board. (2) Any other person may submit financial information to an information utility, and any person with respect to whom such information is submitted may dispute the same in such manner as may be specified. (3) At the stage of admission of an application under section 7 or section 9, the records of an information utility shall be presumed to be sufficient evidence of the existence of debt and default, in the absence of evidence to the contrary.'",
    whyItMatters: [
      {
        text: "Sufficiency presumption changes the s.7 / s.9 admission dynamic. Where the FC or OC has logged the default with an IU, the application becomes near-procedural at the admission stage. Corporate debtors disputing default must now actively rebut the IU record — they can no longer rely on the absence of formal proof from the creditor.",
        roles: ["coc-member", "operational-creditor", "advisor"],
      },
      {
        text: "Banks and NBFCs must operationalise mandatory IU submission. Compliance teams should expect the IBBI to issue specific timelines (likely 7 / 15 / 30 days from default crystallisation depending on facility type). Non-submission is now a s.67B contravention.",
        roles: ["coc-member", "advisor"],
      },
      {
        text: "ARCs are now expressly within scope. Pre-2026, the position on whether ARCs were 'financial creditors' obliged to submit to IUs was uncertain. The amendment clarifies that ARCs are 'regulated creditors' and the obligation applies fully.",
        roles: ["coc-member", "advisor"],
      },
      {
        text: "Operational creditors should also voluntarily log invoices and debit notes with an IU. Even though the s.215 obligation is on regulated creditors, the sufficiency presumption is available to anyone whose record is on the IU. For OCs, IU logging is now a low-cost evidentiary insurance policy.",
        roles: ["operational-creditor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    goDeeper: [
      {
        label: "AZB — IBC 2.0 (admission and IU records)",
        url: "https://www.azbpartners.com/bank/ibc-2-0-major-reforms-to-insolvency-and-bankruptcy-code/",
      },
      {
        label: "SCC Online — Section 215 walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-7", "s-9", "s-67B"],
    themes: ["ibbi-service-providers"],
    populated: true,
  },
  stub({
    id: "s-224",
    ibcSection: "Section 224, IBC 2016",
    ibcSectionShort: "s.224",
    amendmentActSection: "S.59 of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Amendment",
    oneLine: "Insolvency and Bankruptcy Fund. Deferred.",
    themes: ["ib-fund"],
  }),
  {
    id: "s-235A",
    ibcSection: "Section 235A, IBC 2016",
    ibcSectionShort: "s.235A",
    amendmentActSection: "S.61 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Penalty by AA for contraventions where no specific penalty exists: range refreshed to ₹1 lakh–₹2 crore.",
    quickSummary:
      "Section 235A imposes a residual penalty for contraventions of the IBC where no specific penalty has been provided. The 2026 Amendment recalibrates the quantum range: the floor is raised from ₹1 lakh to ₹5 lakh, and the ceiling is raised from ₹2 crore to ₹5 crore (extendable to twice the loss caused or twice the benefit obtained, whichever is higher). The recalibration aligns s.235A with the new s.64A, s.67B and s.67C penalty regimes, ensuring the residual provision is not the cheapest path through the IBC enforcement architecture.",
    prior:
      "Section 235A — If any person contravenes any of the provisions of this Code or the rules or regulations made thereunder for which no penalty or punishment is provided in this Code, such person shall be punishable with fine which shall not be less than one lakh rupees but which may extend to two crore rupees.",
    amended:
      "Section 235A — substituted: 'If any person contravenes any of the provisions of this Code or the rules or regulations made thereunder for which no penalty or punishment is provided in this Code, such person shall be liable to a penalty which shall not be less than five lakh rupees but which may extend to five crore rupees, or twice the loss caused or the benefit obtained, whichever is higher.'",
    whyItMatters: [
      {
        text: "Realistic deterrent. The pre-2026 ₹1-lakh floor was no deterrent to large corporates; raising it to ₹5 lakh makes s.235A meaningful at the small-end. The ₹5-crore (or twice-benefit) ceiling brings s.235A into line with the broader penalty architecture.",
        roles: ["advisor"],
      },
      {
        text: "Read with s.64A, s.67B and s.67C, the IBC's enforcement quantum is meaningfully scaled up. Compliance teams should treat IBC-driven exposure as comparable to SEBI / CCI exposure rather than as the soft-touch regime of pre-2026.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    goDeeper: [
      {
        label: "SCC Online — Section 235A walkthrough",
        url: "https://www.scconline.com/blog/post/2026/04/07/insolvency-bankruptcy-code-amendment-act-2026-explained/",
      },
    ],
    crossRefs: ["s-64A", "s-67B", "s-67C"],
    themes: ["penalty-aa"],
    populated: true,
  },
  {
    id: "s-239",
    ibcSection: "Section 239, IBC 2016",
    ibcSectionShort: "s.239",
    amendmentActSection: "S.62 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Central Government rule-making power expanded: CIIRP (Ch IV-A), Group Insolvency (Ch VA), portal (s.240B), cross-border (s.240C) added as heads.",
    quickSummary:
      "Section 239 enumerates the Central Government's rule-making power. The 2026 Amendment adds heads to support the new architectural pieces of the IBC: rules under Chapter IV-A (Creditor-Initiated IRP), Chapter VA (Group Insolvency), s.240B (electronic insolvency portal), s.240C (cross-border insolvency cooperation), s.59A (voluntary liquidation reversal) and s.28A (transfer of guarantor assets). The amendment is plumbing — necessary to operationalise the substantive Amendment Act provisions, particularly the ones currently deferred.",
    prior:
      "Section 239 — (1) The Central Government may, by notification, make rules for carrying out the provisions of this Code. (2) In particular, and without prejudice to the generality of the foregoing power, such rules may provide for all or any of the following matters, namely:— [enumerated list of heads].",
    amended:
      "Section 239 — same body, with the following heads added to sub-section (2): rules for the conduct of the creditor-initiated insolvency resolution process under Chapter IV-A; rules for group insolvency under Chapter VA; rules for the electronic insolvency portal under section 240B; rules for cross-border insolvency cooperation under section 240C; rules for the reversal of voluntary liquidation under section 59A; rules for the transfer of guarantor assets under section 28A.",
    whyItMatters: [
      {
        text: "Plumbing for the deferred provisions. Each of Chapter IV-A, Chapter VA, s.240B, s.240C will only become operational once both (a) the substantive amendment is notified and (b) the rules under s.239 are issued. Track both.",
        roles: ["advisor"],
      },
      {
        text: "Practitioner watch: the rules under s.28A (transfer of guarantor assets) and under s.59A (voluntary liquidation reversal) are likely to be the first to be issued, since the underlying substantive amendments are already in force. Expect MCA consultation drafts.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    crossRefs: ["s-28A", "s-59", "s-240", "s-240B", "s-240C", "ch-iv-a", "ch-va"],
    themes: ["rules-regulations"],
    populated: true,
  },
  {
    id: "s-240",
    ibcSection: "Section 240, IBC 2016",
    ibcSectionShort: "s.240",
    amendmentActSection: "S.63 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "IBBI regulation-making power expanded: avoidance timelines, CoC standards, claims process, service-provider penalties, central registry.",
    quickSummary:
      "Section 240 lists the IBBI's regulation-making power. The 2026 Amendment adds substantial new heads. The IBBI is now empowered to make regulations on: (i) the timelines and manner of filing avoidance applications under ss.43, 45, 49, 50 and 66 (the failure to comply with which is now a s.67B-actionable contravention); (ii) the standards for CoC functioning (minutes, voting, disclosures) under amended s.196(r); (iii) the consolidated claims-determination procedure that has absorbed the omitted ss.38-42; (iv) the penalty procedure for service providers under s.67B; (v) the maintenance of the central electronic registry under s.196(s); (vi) the conduct of CIIRP under Chapter IV-A; and (vii) the dissolution procedure under amended s.54.",
    prior:
      "Section 240 — (1) The Board may, by notification, make regulations consistent with this Code and the rules made thereunder, to carry out the provisions of this Code. (2) Such regulations may provide for all or any of the following matters... [enumerated list].",
    amended:
      "Section 240 — same body, with substantial new heads added to sub-section (2): regulations on avoidance application timelines and form; regulations on CoC functioning standards; regulations on the consolidated claims-determination procedure; regulations on the penalty procedure for service providers; regulations on the central electronic registry; regulations on the CIIRP under Chapter IV-A; regulations on the dissolution procedure under section 54.",
    whyItMatters: [
      {
        text: "Bulk of the operational detail moves to regulations. The amendment's effective architecture (avoidance timelines, claims process, CoC governance, penalty procedure) now sits at the regulator's level — making the IBBI's regulation-making cadence the controlling rhythm for the next 12-18 months.",
        roles: ["rp", "liquidator", "advisor"],
      },
      {
        text: "Expect a rolling series of consultation drafts. Practitioners should monitor IBBI's discussion-paper page closely. The avoidance-timeline regulation is likely to be early in the queue given the s.25(2)(j) duty has already commenced.",
        roles: ["advisor"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    crossRefs: ["s-25", "s-35", "s-67B", "s-196"],
    themes: ["rules-regulations"],
    populated: true,
  },
  stub({
    id: "s-240B",
    ibcSection: "Section 240B, IBC 2016 (new)",
    ibcSectionShort: "s.240B",
    amendmentActSection: "S.65 of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Insertion",
    oneLine: "Electronic insolvency portal — rule-making power. Deferred.",
    themes: ["portal-cross-border"],
  }),
  stub({
    id: "s-240C",
    ibcSection: "Section 240C, IBC 2016 (new)",
    ibcSectionShort: "s.240C",
    amendmentActSection: "S.65 of the Amendment Act, 2026",
    status: "deferred",
    natureOfChange: "Insertion",
    oneLine:
      "Cross-border insolvency — UNCITRAL-aligned cooperation framework. Deferred.",
    themes: ["portal-cross-border"],
  }),
  {
    id: "s-242",
    ibcSection: "Section 242, IBC 2016",
    ibcSectionShort: "s.242",
    amendmentActSection: "S.66 of the Amendment Act, 2026",
    status: "live",
    natureOfChange: "Amendment",
    oneLine:
      "Removal of difficulties: new 5-year corrective-order power for the Central Government, addressing 2026-Amendment implementation issues.",
    quickSummary:
      "Section 242 carries the standard 'removal of difficulties' formula. The 2026 Amendment inserts a new sub-section (1A) giving the Central Government an express power to issue corrective orders, for a period of five years from the date the 2026 Amendment commences, to address any difficulty arising in giving effect to the changes introduced by the Amendment Act. This is broader than the standard removal-of-difficulties clause: it allows the Central Government to recalibrate transitional rules, fix unintended consequences, and adjust the staggered commencement architecture without going back to Parliament for further legislative action.",
    prior:
      "Section 242 — (1) If any difficulty arises in giving effect to the provisions of this Code, the Central Government may, by order published in the Official Gazette, make such provisions, not inconsistent with the provisions of this Code, as may appear to it to be necessary for removing the difficulty: Provided that no order shall be made under this section after the expiry of five years from the commencement of this Code.",
    amended:
      "Section 242 — same body, with new sub-section (1A) inserted: 'Notwithstanding sub-section (1), if any difficulty arises in giving effect to the provisions of the Insolvency and Bankruptcy Code (Amendment) Act, 2026, or any provision thereof, the Central Government may, by order published in the Official Gazette, make such provisions, not inconsistent with this Code, as may appear to it to be necessary for removing the difficulty: Provided that no order shall be made under this sub-section after the expiry of five years from the commencement of the Insolvency and Bankruptcy Code (Amendment) Act, 2026.'",
    whyItMatters: [
      {
        text: "5-year executive recalibration window. The Central Government has explicit authority through 26 May 2031 to issue corrective orders that fix implementation issues with the 2026 Amendment. Practitioners encountering unintended consequences should bring them to MCA's attention — the corrective-order route is faster than legislative amendment.",
        roles: ["advisor"],
      },
      {
        text: "Transitional issues to watch: avoidance-application look-back for CIRPs commenced before 26 May 2026; treatment of in-flight withdrawal applications under s.12A; treatment of pre-26-May approved resolution plans where the dissenting FC distribution was calculated on the 2019 floor. These are likely candidates for corrective orders.",
        roles: ["advisor", "rp"],
      },
    ],
    primarySources: [primaryGazette, primaryIbc, primaryCommencement],
    crossRefs: ["s-1-overview"],
    themes: ["removal-difficulties"],
    populated: true,
  },
];

// Convenience selectors used by the routes.
export function provisionById(id: string): Provision | undefined {
  return provisions.find((p) => p.id === id);
}

export function provisionsByTheme(themeId: string): Provision[] {
  return provisions.filter((p) => p.themes.includes(themeId));
}
