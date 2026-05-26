import { siteConfig } from "../data/siteConfig";

function buildMailto(context?: string) {
  const subject = encodeURIComponent(
    `IBC Explorer feedback${context ? `: ${context}` : ""}`,
  );
  const pageUrl =
    typeof window !== "undefined" ? window.location.href : "";
  const body = encodeURIComponent(
    [
      "Hi Pramit,",
      "",
      "I came across the following on the IBC Amendment Explorer:",
      "",
      "What I saw / what seems off:",
      "",
      "What I think it should say (or my correction):",
      "",
      `Page: ${pageUrl}${context ? `\nContext: ${context}` : ""}`,
      "",
      "Thanks,",
    ].join("\n"),
  );
  return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
}

function buildGithubIssue(context?: string) {
  if (!siteConfig.githubRepoUrl) return null;
  const title = encodeURIComponent(
    `Feedback${context ? `: ${context}` : ""}`,
  );
  const pageUrl =
    typeof window !== "undefined" ? window.location.href : "";
  const body = encodeURIComponent(
    `**Page:** ${pageUrl}\n${context ? `**Context:** ${context}\n` : ""}\n**Issue or suggestion:**\n\n`,
  );
  return `${siteConfig.githubRepoUrl.replace(/\/$/, "")}/issues/new?title=${title}&body=${body}`;
}

/**
 * Compact feedback link. Useful in footers and at the foot of provision cards.
 */
export function FeedbackLink({
  context,
  label = "Spot something off? Send feedback",
}: {
  context?: string;
  label?: string;
}) {
  const mailto = buildMailto(context);
  const gh = buildGithubIssue(context);
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <a className="no-deco font-medium text-ink hover:text-accent underline decoration-dotted decoration-accentLight underline-offset-2" href={mailto}>
        {label} ↗
      </a>
      {gh ? (
        <>
          <span aria-hidden className="text-line">·</span>
          <a className="no-deco font-medium text-ink hover:text-accent underline decoration-dotted decoration-accentLight underline-offset-2" href={gh} target="_blank" rel="noreferrer noopener">
            Open a GitHub issue ↗
          </a>
        </>
      ) : null}
    </span>
  );
}

/**
 * Full feedback section. Used on the home page and at the foot of the
 * About page. The pink-bordered card matches the AI-notice band.
 */
export function FeedbackPanel({ context }: { context?: string }) {
  const mailto = buildMailto(context);
  const gh = buildGithubIssue(context);
  return (
    <section className="rounded-hero border border-accentLight bg-accentBg p-6 sm:p-8">
      <div className="eyebrow text-accentDark">Spotted something off?</div>
      <h2 className="panel-h2 mt-2">Tell us. It takes a click.</h2>
      <p className="lead mt-3 max-w-prose">
        This site is experimental and the cards were drafted with AI
        assistance. If you spot an error, missing context, or unclear framing,
        the fastest way to get it fixed is to send a quick note. Each card has
        its own feedback link that captures the page and provision context for
        you — no need to copy anything across.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a className="btn-primary no-deco" href={mailto}>
          Email feedback ↗
        </a>
        {gh ? (
          <a
            className="btn-secondary no-deco"
            href={gh}
            target="_blank"
            rel="noreferrer noopener"
          >
            Open a GitHub issue ↗
          </a>
        ) : null}
      </div>
    </section>
  );
}
