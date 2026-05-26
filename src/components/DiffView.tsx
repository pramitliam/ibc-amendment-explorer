import { useMemo, useState } from "react";
import { diffWords } from "../lib/diff";
import type { NatureOfChange } from "../lib/types";

type Mode = "diff" | "side-by-side";

export default function DiffView({
  prior,
  amended,
  nature,
}: {
  prior: string;
  amended: string;
  nature: NatureOfChange;
}) {
  const [mode, setMode] = useState<Mode>("diff");
  const segments = useMemo(() => diffWords(prior, amended), [prior, amended]);

  const isOmission = nature === "Omission";
  const isInsertion = nature === "Insertion";

  return (
    <section aria-labelledby="diff-heading" className="space-y-3">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div id="diff-heading" className="eyebrow">
          Before &amp; after
        </div>
        <div
          className="inline-flex rounded-chip border border-line bg-white p-1 text-[0.78rem]"
          role="tablist"
        >
          <button
            role="tab"
            aria-selected={mode === "diff"}
            onClick={() => setMode("diff")}
            className={`rounded-chip px-3 py-1 transition font-medium ${
              mode === "diff" ? "bg-ink text-white" : "text-ink3 hover:text-ink"
            }`}
          >
            Inline diff
          </button>
          <button
            role="tab"
            aria-selected={mode === "side-by-side"}
            onClick={() => setMode("side-by-side")}
            className={`rounded-chip px-3 py-1 transition font-medium ${
              mode === "side-by-side"
                ? "bg-ink text-white"
                : "text-ink3 hover:text-ink"
            }`}
          >
            Side by side
          </button>
        </div>
      </header>

      {mode === "diff" ? (
        <div className="panel text-[0.95rem] leading-7 text-ink2 whitespace-pre-wrap">
          {segments.map((s, i) => {
            if (s.type === "equal") return <span key={i}>{s.text}</span>;
            if (s.type === "del")
              return (
                <span key={i} className="diff-del">
                  {s.text}
                </span>
              );
            return (
              <span key={i} className="diff-add">
                {s.text}
              </span>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card">
            <div className="text-[0.7rem] uppercase tracking-eyebrow text-diff-delText mb-2 font-semibold">
              Prior provision
            </div>
            <p className="text-[0.95rem] leading-7 text-ink2 whitespace-pre-wrap">
              {isInsertion ? (
                <span className="italic text-ink3">
                  No equivalent &mdash; this is an insertion.
                </span>
              ) : (
                prior
              )}
            </p>
          </div>
          <div className="card">
            <div className="text-[0.7rem] uppercase tracking-eyebrow text-diff-addText mb-2 font-semibold">
              New provision
            </div>
            <p className="text-[0.95rem] leading-7 text-ink2 whitespace-pre-wrap">
              {isOmission ? (
                <span className="italic text-ink3">
                  Omitted by the Amendment Act.
                </span>
              ) : (
                amended
              )}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
