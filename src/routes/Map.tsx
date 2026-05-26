import { useMemo, useState } from "react";
import { themes } from "../data/themes";
import { provisions } from "../data/provisions";
import ThemeTile from "../components/ThemeTile";

type Filter = "all" | "live" | "deferred";

export default function Map() {
  const [filter, setFilter] = useState<Filter>("all");

  const liveCount = provisions.filter((p) => p.status === "live").length;
  const deferredCount = provisions.filter(
    (p) => p.status === "deferred" || p.status === "partial",
  ).length;
  const totalCount = provisions.length;

  const visibleThemes = useMemo(() => {
    if (filter === "all") return themes;
    return themes.filter((t) => {
      const items = provisions.filter((p) => p.themes.includes(t.id));
      if (filter === "live") return items.some((p) => p.status === "live");
      return items.some(
        (p) => p.status === "deferred" || p.status === "partial",
      );
    });
  }, [filter]);

  return (
    <div className="space-y-8">
      <div>
        <div className="eyebrow">At-a-glance</div>
        <h1 className="hero-h1 mt-2">Map of the amendments</h1>
        <p className="lead mt-3">
          {liveCount} of {totalCount} amending sections live from 26 May 2026;{" "}
          {deferredCount} deferred or partially in force &mdash; notably the
          Creditor-Initiated IRP (Chapter IV-A), Group Insolvency (Chapter VA),
          the electronic portal (s.240B) and cross-border insolvency
          (s.240C).
        </p>
      </div>

      <div className="inline-flex rounded-chip border border-line bg-white p-1 text-[0.85rem]" role="tablist">
        {(["all", "live", "deferred"] as Filter[]).map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-chip px-4 py-1.5 transition font-medium ${
              filter === f ? "bg-ink text-white" : "text-ink2 hover:text-ink"
            }`}
          >
            {f === "all" ? "All" : f === "live" ? "Live only" : "Deferred only"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleThemes.map((t) => (
          <ThemeTile key={t.id} theme={t} provisions={provisions} />
        ))}
      </div>
    </div>
  );
}
