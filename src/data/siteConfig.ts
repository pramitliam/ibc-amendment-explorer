// Single source of truth for site-level configuration. Update values here
// rather than chasing references across components.

export const siteConfig = {
  // Feedback destination — used by FeedbackButton to build mailto: links.
  contactEmail: "pramit.mohanty@gmail.com",

  // Optional GitHub repository URL. If set, the feedback section also shows
  // a "Report on GitHub" link. Leave as empty string to hide.
  githubRepoUrl: "https://github.com/pramitliam/ibc-amendment-explorer",

  // Shown in the footer and on the About page.
  versionLabel: "v0.3 — experimental, AI-assisted",

  // The lead disclaimer used across the site.
  aiNoticeShort:
    "Content on this site was drafted with AI assistance. It is experimental, may contain errors, and is not legal advice. Always verify against the gazette PDF, the IBBI regulations and the consolidated IBC on India Code before acting.",
};
