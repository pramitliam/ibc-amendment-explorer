import { Link } from "react-router-dom";
import { provisions } from "../data/provisions";
import { siteConfig } from "../data/siteConfig";
import { FeedbackPanel } from "../components/Feedback";

export default function Home() {
  const liveCount = provisions.filter((p) => p.status === "live").length;
  const deferredCount = provisions.filter((p) => p.status === "deferred").length;
  const partialCount = provisions.filter((p) => p.status === "partial").length;
  const totalCount = provisions.length;

  return (
    <div className="space-y-12">
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <span className="inline-flex items-center rounded-chip bg-ink text-canvas px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
            Experimental · AI-assisted
          </span>
          <span className="inline-flex items-center rounded-chip border border-accent text-accentDark bg-accentBg px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
            Act 6 of 2026 · Live 26 May 2026
          </span>
        </div>

        <h1 className="font-semibold tracking-tight text-ink"
            style={{
              fontSize: "clamp(2.4rem, 6vw, 4.25rem)",
              lineHeight: 1.02,
              letterSpacing: "-0.025em",
            }}>
          India&rsquo;s biggest insolvency<br />
          rewrite since 2016 &mdash;<br />
          <span className="text-accent">read the diff.</span>
        </h1>

        <p className="lead mt-6 text-[1.05rem]"
           style={{
             fontSize: "clamp(1.05rem, 1.7vw, 1.22rem)",
             color: "#4a4a4a",
             maxWidth: "62ch",
           }}>
          A beginner&rsquo;s explorer for the Insolvency and Bankruptcy Code
          (Amendment) Act, 2026. Before / after for every amended provision,
          a role-based tour, and a curated reading list of leading commentary
          &mdash; all on one page, no sign-up.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/tour" className="btn-primary no-deco">
            Start the 3-step tour
          </Link>
          <Link to="/explorer" className="btn-secondary no-deco">
            Skip to all {totalCount} provisions
          </Link>
        </div>

        {/* Stat bar — big, confident numbers */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <BigStat number={liveCount} label="sections live" tone="live" />
          <BigStat number={deferredCount} label="deferred" tone="deferred" />
          <BigStat number={partialCount} label="partial" tone="partial" />
          <BigStat number={totalCount} label="provision cards" tone="ink" />
        </div>

        {/* Diff teaser — the killer visual: what this site actually does */}
        <DiffTeaser />
      </section>

      {/* ============ AI / EXPERIMENTAL CALLOUT ============ */}
      <section className="rounded-hero border-2 border-accent bg-accentBg p-6 sm:p-8">
        <div className="eyebrow text-accentDark">Important to know</div>
        <h2 className="panel-h2 mt-2 text-ink">
          This site is AI-generated, experimental, and educational.
        </h2>
        <p className="lead mt-4 text-ink2 max-w-prose">
          {siteConfig.aiNoticeShort}
        </p>
        <p className="mt-3 text-[0.95rem] text-ink2 max-w-prose">
          Treat the cards as a starting point for orientation, not as a
          substitute for the gazette. If you spot an error, please{" "}
          <a href="#feedback" className="font-medium">
            send feedback
          </a>{" "}
          &mdash; it&rsquo;s a single click from any card.
        </p>
      </section>

      {/* ============ FEATURED CHANGES ============ */}
      <section>
        <div className="flex items-baseline justify-between flex-wrap gap-3 mb-6">
          <div>
            <div className="eyebrow">Three changes that matter most</div>
            <h2 className="panel-h2 mt-2 text-ink">If you read nothing else, read these.</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FeaturedChangeCard
            num="01"
            title="The dissenting financial creditor floor just got tighter."
            body="The 2019 'liquidation value' floor is replaced by a 'lower of' formulation. Codifies India Resurgence v Amit Metaliks — creditor-unfriendly for secured FCs with high collateral."
            href="#/explorer/s-30"
            cta="Read Section 30"
          />
          <FeaturedChangeCard
            num="02"
            title="The Rainbow Papers loophole is closed."
            body="Statutory charges no longer create secured-creditor priority in liquidation. Plus: secured creditors are now expressly co-extensive with the value of their security."
            href="#/explorer/s-53"
            cta="Read Section 53"
          />
          <FeaturedChangeCard
            num="03"
            title="Clean-slate is now statute, not just precedent."
            body="Ghanashyam Mishra is codified in s.31(6). And licences and permits expressly survive plan approval — overriding sector-regulator termination grounds."
            href="#/explorer/s-31"
            cta="Read Section 31"
          />
        </div>
      </section>

      {/* ============ WHAT IS IN THIS SITE ============ */}
      <section>
        <div className="eyebrow mb-3">What is in this site</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/map" className="no-deco card-interactive">
            <div className="font-semibold text-ink">At-a-glance map</div>
            <p className="text-[0.88rem] text-ink3 mt-1.5">
              {liveCount} of {totalCount} sections live. Filter by theme, see
              what is deferred at a glance.
            </p>
          </Link>
          <Link to="/timeline" className="no-deco card-interactive">
            <div className="font-semibold text-ink">Timeline</div>
            <p className="text-[0.88rem] text-ink3 mt-1.5">
              Presidential assent, gazette publication, the 22 May 2026
              notification, the 26 May commencement, and what is awaited.
            </p>
          </Link>
          <Link to="/explorer" className="no-deco card-interactive">
            <div className="font-semibold text-ink">Explorer</div>
            <p className="text-[0.88rem] text-ink3 mt-1.5">
              Provision-by-provision cards with before/after diff and
              practitioner notes.
            </p>
          </Link>
          <Link to="/sources" className="no-deco card-interactive">
            <div className="font-semibold text-ink">Sources</div>
            <p className="text-[0.88rem] text-ink3 mt-1.5">
              Curated compendium &mdash; gazette, regulations, leading firm
              analyses, academic commentary. Opens in new tab.
            </p>
          </Link>
        </div>
      </section>

      {/* ============ COVERAGE NOTE ============ */}
      <section className="rounded-card border border-line bg-cream p-5 sm:p-6">
        <div className="eyebrow text-ink3">A note on coverage</div>
        <p className="text-[0.95rem] text-ink2 leading-7 mt-2 max-w-prose">
          Cards for the <strong className="text-ink">{liveCount} live</strong>{" "}
          and <strong className="text-ink">{partialCount} partial</strong>{" "}
          provisions have been populated with diffs, plain-English summaries
          and practitioner notes.{" "}
          Cards for the <strong className="text-ink">{deferredCount} deferred</strong>{" "}
          provisions remain as stubs &mdash; they carry the correct status,
          theme and cross-references but their bodies are flagged{" "}
          &lsquo;stub &mdash; body pending&rsquo;. They will be filled in
          progressively as MCA notifies those provisions into force.
        </p>
      </section>

      {/* ============ FEEDBACK CTA ============ */}
      <span id="feedback" />
      <FeedbackPanel context="Home page" />
    </div>
  );
}

function BigStat({
  number,
  label,
  tone,
}: {
  number: number;
  label: string;
  tone: "live" | "deferred" | "partial" | "ink";
}) {
  const colourClass =
    tone === "live"
      ? "text-statusLive"
      : tone === "deferred"
      ? "text-statusDeferred"
      : tone === "partial"
      ? "text-statusPartial"
      : "text-ink";
  return (
    <div className="rounded-card border border-line bg-white p-4 sm:p-5">
      <div
        className={`font-semibold ${colourClass}`}
        style={{
          fontSize: "clamp(2.4rem, 5vw, 3.4rem)",
          lineHeight: 1,
          letterSpacing: "-0.03em",
        }}
      >
        {number}
      </div>
      <div className="mt-2 text-[0.78rem] uppercase tracking-eyebrow text-ink3 font-semibold">
        {label}
      </div>
    </div>
  );
}

function DiffTeaser() {
  return (
    <div className="mt-12 border-t border-dashed border-line pt-8">
      <div className="eyebrow text-accentDark mb-3">What this site does</div>
      <p className="text-[0.95rem] leading-7 text-ink2 max-w-prose mb-5">
        For every amended provision, a side-by-side diff with red
        strike-through for deletions and green underline for insertions. Read
        the change in seconds, not paragraphs.
      </p>
      <div className="rounded-card border border-line bg-cream p-5 sm:p-6">
        <div className="text-[0.7rem] uppercase tracking-eyebrow text-ink3 font-semibold mb-3">
          Section 30(2)(b)(ii) &mdash; dissenting financial creditor floor
        </div>
        <p className="text-[0.95rem] leading-7 text-ink2 font-serif" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
          &hellip;the payment of debts of financial creditors who do not vote
          in favour of the resolution plan, in such manner as may be specified
          by the Board, which shall not be less than{" "}
          <span className="diff-del">
            the amount to be paid to such creditors in accordance with
            sub-section (1) of section 53 of the Code in the event of a
            liquidation of the corporate debtor
          </span>{" "}
          <span className="diff-add">
            the lower of (a) the amount in liquidation under section 53; or
            (b) the amount that would have been payable if the resolution
            proceeds were distributed under the section 53 waterfall
          </span>
          &hellip;
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[0.85rem] text-ink3">
          <span>
            Codifies <em>India Resurgence v Amit Metaliks</em> (SC, 2021).
          </span>
          <Link to="/explorer/s-30" className="no-deco font-semibold text-accent hover:text-ink">
            Read the full Section 30 card ↗
          </Link>
        </div>
      </div>
    </div>
  );
}

function FeaturedChangeCard({
  num,
  title,
  body,
  href,
  cta,
}: {
  num: string;
  title: string;
  body: string;
  href: string;
  cta: string;
}) {
  return (
    <a
      href={href}
      className="no-deco group rounded-card border border-line bg-white p-6 flex flex-col gap-3 transition hover:border-ink hover:shadow-card"
      style={{ minHeight: "260px" }}
    >
      <div
        className="font-semibold text-accent"
        style={{
          fontSize: "2.6rem",
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
      >
        {num}
      </div>
      <div
        className="font-semibold text-ink"
        style={{ fontSize: "1.25rem", lineHeight: 1.25 }}
      >
        {title}
      </div>
      <p className="text-[0.92rem] text-ink2 leading-relaxed flex-grow">
        {body}
      </p>
      <div className="text-[0.85rem] font-semibold text-accent group-hover:text-ink">
        {cta} ↗
      </div>
    </a>
  );
}
