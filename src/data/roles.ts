import type { Role } from "../lib/types";

export const roles: Role[] = [
  {
    id: "resolution-applicant",
    label: "Resolution Applicant",
    blurb:
      "You are evaluating or submitting a resolution plan for a corporate debtor.",
    modules: [
      "s-30",
      "s-31",
      "s-30-dissenting-fc",
      "s-31-implementation-committee",
      "s-64A",
    ],
  },
  {
    id: "rp",
    label: "Resolution Professional",
    blurb: "You are running a CIRP, a PPIRP, or stepping into a CIIRP.",
    modules: [
      "s-12A",
      "s-16",
      "s-22",
      "s-18",
      "s-26",
      "s-66",
      "s-30",
      "s-33",
      "s-67B",
    ],
  },
  {
    id: "liquidator",
    label: "Liquidator",
    blurb: "You are running a compulsory or voluntary liquidation.",
    modules: ["s-35", "s-38-42", "s-52", "s-53", "s-54", "s-66", "s-33"],
  },
  {
    id: "coc-member",
    label: "CoC Member (Financial Creditor)",
    blurb:
      "You sit on the Committee of Creditors and vote on plans, withdrawals, liquidation.",
    modules: [
      "s-21",
      "s-33",
      "s-30-dissenting-fc",
      "s-30",
      "s-54E-thresholds",
      "s-196",
      "s-67B",
    ],
  },
  {
    id: "operational-creditor",
    label: "Operational Creditor",
    blurb: "You are an OC weighing s.9 admission or chasing dues in a CIRP.",
    modules: ["s-9", "s-215", "s-67C", "s-64A", "s-5"],
  },
  {
    id: "advisor",
    label: "Advisor (Counsel / Consultant)",
    blurb:
      "In-house counsel, external counsel, or restructuring consultant working across roles.",
    modules: [
      "s-5",
      "s-31",
      "s-43",
      "s-96",
      "s-67B",
      "ch-iv-a",
      "ch-va",
      "s-240C",
    ],
  },
  {
    id: "stakeholder",
    label: "Interested Stakeholder",
    blurb:
      "Academic, regulator, journalist or student trying to understand the architecture.",
    modules: [
      "s-1-overview",
      "s-31",
      "s-96",
      "ch-va",
      "s-240C",
      "ch-iv-a",
    ],
  },
];
