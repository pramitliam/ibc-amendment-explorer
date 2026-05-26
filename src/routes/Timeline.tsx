import { timeline } from "../data/timeline";

const statusClass = {
  done: "border-statusLiveBorder bg-statusLiveBg text-statusLive",
  live: "border-statusLiveBorder bg-statusLiveBg text-statusLive",
  awaited: "border-statusDeferredBorder bg-statusDeferredBg text-statusDeferred",
} as const;

const statusLabel = {
  done: "Done",
  live: "Live",
  awaited: "Awaited",
} as const;

export default function Timeline() {
  return (
    <div className="space-y-8">
      <div>
        <div className="eyebrow">Timeline</div>
        <h1 className="hero-h1 mt-2">From Bill to commencement</h1>
        <p className="lead mt-3">
          The 26 May 2026 commencement is one of seven milestones. Three are
          done; one is live; three are awaited.
        </p>
      </div>

      <ol className="relative border-l-2 border-line ml-3 space-y-8">
        {timeline.map((m) => (
          <li key={m.id} className="pl-6 relative">
            <span
              className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 ${
                m.status === "awaited"
                  ? "border-statusDeferred bg-canvas"
                  : "border-statusLive bg-statusLive"
              }`}
              aria-hidden
            />
            <div className="flex flex-wrap items-baseline gap-3 text-[0.72rem] uppercase tracking-eyebrow text-ink3 font-semibold">
              <span>{m.date}</span>
              <span className={`inline-flex items-center rounded-chip border px-2.5 py-0.5 font-semibold ${statusClass[m.status]}`}>
                {statusLabel[m.status]}
              </span>
            </div>
            <h2 className="text-[1.15rem] font-semibold text-ink mt-1.5">
              {m.label}
            </h2>
            <p className="text-[0.95rem] text-ink2 mt-1.5 leading-7 max-w-prose">
              {m.description}
            </p>
            {m.primarySource ? (
              <p className="mt-2 text-[0.9rem]">
                <a href={m.primarySource.url} target="_blank" rel="noreferrer noopener">
                  {m.primarySource.label} ↗
                </a>
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
