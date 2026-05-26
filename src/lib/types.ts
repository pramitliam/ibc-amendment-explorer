export type Status = "live" | "deferred" | "partial";

export type NatureOfChange =
  | "Amendment"
  | "Substitution"
  | "Insertion"
  | "Omission";

export type RoleId =
  | "resolution-applicant"
  | "rp"
  | "liquidator"
  | "coc-member"
  | "operational-creditor"
  | "advisor"
  | "stakeholder";

export type Role = {
  id: RoleId;
  label: string;
  blurb: string;
  modules: string[]; // provision ids in suggested order
};

export type ThemeId = string;

export type Theme = {
  id: ThemeId;
  name: string;
  blurb: string;
  sectionIds: string[]; // provision ids that fall under this theme
};

export type SourceLink = {
  label: string;
  url: string;
};

export type Provision = {
  id: string; // e.g. "s-30"
  ibcSection: string; // "Section 30, IBC 2016"
  ibcSectionShort: string; // "s.30"
  amendmentActSection: string; // "S.18 of the Amendment Act, 2026"
  status: Status;
  statusNote?: string; // for partial, what's in / out
  natureOfChange: NatureOfChange;
  oneLine: string; // <=20 words
  quickSummary: string; // 2-4 sentences plain English
  prior: string; // "before" text or "No equivalent" for insertions
  amended: string; // "after" text or "Omitted" for omissions
  whyItMatters: { text: string; roles: RoleId[] }[];
  primarySources: SourceLink[];
  goDeeper?: SourceLink[];
  crossRefs?: string[]; // provision ids
  themes: ThemeId[];
  populated: boolean; // false for stub cards
};

export type CompendiumTier =
  | "binding"
  | "tier-1"
  | "tier-2"
  | "tier-3";

export type CompendiumCategory =
  | "primary-law"
  | "adjacent-law"
  | "government-regulator"
  | "indian-law-firms"
  | "big-four"
  | "academic-civil-society"
  | "legal-press-experts"
  | "international-firms";

export type Source = {
  id: string;
  publisher: string;
  title: string;
  date: string; // e.g. "7 Apr 2026" or "2024"
  url: string;
  tier: CompendiumTier;
  category: CompendiumCategory;
  value: string; // one sentence on what it's best used for
};

export type TimelineMilestone = {
  id: string;
  date: string; // display string
  label: string;
  description: string;
  status: "done" | "live" | "awaited";
  primarySource?: SourceLink;
};
