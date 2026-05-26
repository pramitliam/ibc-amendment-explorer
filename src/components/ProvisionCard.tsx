import { Link } from "react-router-dom";
import type { Provision } from "../lib/types";
import StatusChip from "./StatusChip";
import RoleChip from "./RoleChip";
import DiffView from "./DiffView";
import { FeedbackLink } from "./Feedback";

export default function ProvisionCard({
  provision,
  expanded = false,
}: {
  provision: Provision;
  expanded?: boolean;
}) {
  if (!expanded) {
    return (
      <Link
        to={`/explorer/${provision.id}`}
        className="no-deco card-interactive flex flex-col gap-2.5"
      >
        <div className="flex flex-wrap items-center gap-2 justify-between">
          <div className="font-semibold text-ink text-[0.98rem]">
            {provision.ibcSection}
          </div>
          <StatusChip status={provision.status} note={provision.statusNote} />
        </div>
        <div className="text-[0.75rem] uppercase tracking-[0.06em] text-ink3 font-semibold">
          {provision.amendmentActSection} · {provision.natureOfChange}
        </div>
        <p className="text-[0.92rem] text-ink2 mt-1 leading-relaxed">
          {provision.oneLine}
        </p>
        {!provision.populated ? (
          <span className="inline-flex w-fit items-center rounded-chip border border-statusDeferredBorder bg-statusDeferredBg text-statusDeferred px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.06em] mt-1.5">
            Stub &mdash; body pending
          </span>
        ) : null}
      </Link>
    );
  }

  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <div className="eyebrow">
          {provision.amendmentActSection} · {provision.natureOfChange}
        </div>
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <h1 className="hero-h1">{provision.ibcSection}</h1>
          <StatusChip status={provision.status} note={provision.statusNote} />
        </div>
        <p className="lead">{provision.oneLine}</p>
      </header>

      <section className="panel">
        <div className="eyebrow mb-3">Quick summary</div>
        <p className="text-[1rem] text-ink2 leading-7 max-w-prose">
          {provision.quickSummary}
        </p>
      </section>

      <DiffView
        prior={provision.prior}
        amended={provision.amended}
        nature={provision.natureOfChange}
      />

      <section>
        <div className="eyebrow mb-3">Why it matters</div>
        <ul className="space-y-3">
          {provision.whyItMatters.map((bullet, i) => (
            <li key={i} className="card">
              <p className="text-[0.95rem] leading-7 text-ink2">{bullet.text}</p>
              {bullet.roles.length ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {bullet.roles.map((r) => (
                    <RoleChip key={r} role={r} />
                  ))}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="eyebrow mb-3">Primary sources</div>
        <ul className="space-y-2">
          {provision.primarySources.map((s, i) => (
            <li key={i} className="text-[0.95rem]">
              <a href={s.url} target="_blank" rel="noreferrer noopener">
                {s.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </section>

      {provision.goDeeper && provision.goDeeper.length > 0 ? (
        <section>
          <div className="eyebrow mb-3">Go deeper</div>
          <ul className="space-y-2">
            {provision.goDeeper.map((s, i) => (
              <li key={i} className="text-[0.95rem]">
                <a href={s.url} target="_blank" rel="noreferrer noopener">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {provision.crossRefs && provision.crossRefs.length > 0 ? (
        <section>
          <div className="eyebrow mb-3">Cross-references</div>
          <div className="flex flex-wrap gap-1.5">
            {provision.crossRefs.map((id) => (
              <Link
                key={id}
                to={`/explorer/${id}`}
                className="no-deco chip hover:border-ink hover:text-ink transition"
              >
                {id.replace("s-", "s.").replace("ch-", "Ch.")}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* AI / experimental notice + per-card feedback */}
      <section className="rounded-card border border-accentLight bg-accentBg p-5 text-[0.85rem] text-ink2 leading-relaxed">
        <div className="eyebrow text-accentDark mb-2">A note on this card</div>
        <p>
          This card was drafted with AI assistance. It is experimental, may
          contain errors, and is not legal advice &mdash; verify against the
          gazette PDF, the consolidated IBC on India Code and the IBBI
          regulations before acting.
        </p>
        <p className="mt-3">
          <FeedbackLink
            context={provision.ibcSection}
            label="Spot something off on this card? Send feedback"
          />
        </p>
      </section>
    </article>
  );
}
