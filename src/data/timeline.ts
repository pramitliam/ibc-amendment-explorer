import type { TimelineMilestone } from "../lib/types";

export const timeline: TimelineMilestone[] = [
  {
    id: "assent",
    date: "6 Apr 2026",
    label: "Presidential assent",
    description:
      "President assents to the Insolvency and Bankruptcy Code (Amendment) Act, 2026 (Act 6 of 2026).",
    status: "done",
    primarySource: {
      label: "Gazette notification — Act 6 of 2026",
      url: "https://ibbi.gov.in/uploads/legalframwork/2026-04-07-115842-i5nsk-7ed69ef2a4d23a8b0d472cc0fcd55e79.pdf",
    },
  },
  {
    id: "gazette-publication",
    date: "6 Apr 2026",
    label: "Published in the Gazette",
    description:
      "Amendment Act published in the Official Gazette of India.",
    status: "done",
    primarySource: {
      label: "Gazette PDF (IBBI mirror)",
      url: "https://ibbi.gov.in/uploads/legalframwork/2026-04-07-115842-i5nsk-7ed69ef2a4d23a8b0d472cc0fcd55e79.pdf",
    },
  },
  {
    id: "commencement-notification",
    date: "22 May 2026",
    label: "MCA notification S.O. 2625(E)",
    description:
      "Central Government appoints 26 May 2026 as the date of commencement for the notified provisions of the Amendment Act.",
    status: "done",
    primarySource: {
      label: "MCA notifications page",
      url: "https://www.mca.gov.in/content/mca/global/en/acts-rules/ebooks/notifications.html",
    },
  },
  {
    id: "commencement",
    date: "26 May 2026",
    label: "Commencement (49 notified sections)",
    description:
      "Notified provisions of the Amendment Act take effect. 22 sections remain deferred for separate notification.",
    status: "live",
    primarySource: {
      label: "MCA notifications page",
      url: "https://www.mca.gov.in/content/mca/global/en/acts-rules/ebooks/notifications.html",
    },
  },
  {
    id: "regulations-update",
    date: "Expected",
    label: "IBBI regulation amendments",
    description:
      "IBBI to issue corresponding amendments to CIRP, Liquidation Process, Voluntary Liquidation and PPIRP Regulations to align with the new statutory architecture.",
    status: "awaited",
    primarySource: {
      label: "IBBI legal framework page",
      url: "https://ibbi.gov.in/legal-framework/notifications",
    },
  },
  {
    id: "deferred-notifications",
    date: "Expected",
    label: "Deferred provisions notification",
    description:
      "MCA to notify deferred provisions — most importantly Chapter IV-A (Creditor-Initiated IRP), Chapter VA (Group Insolvency), s.240B (electronic portal), s.240C (cross-border).",
    status: "awaited",
  },
  {
    id: "rules-240bc",
    date: "Expected",
    label: "Rules under ss.59A, 240B, 240C",
    description:
      "Central Government to prescribe rules for voluntary liquidation reversal (s.59A), the electronic insolvency portal (s.240B), and cross-border insolvency cooperation (s.240C).",
    status: "awaited",
  },
];
