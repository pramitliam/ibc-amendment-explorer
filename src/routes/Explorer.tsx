import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { provisions } from "../data/provisions";
import { themes } from "../data/themes";
import { buildProvisionIndex } from "../lib/search";
import ProvisionCard from "../components/ProvisionCard";
import type { Status } from "../lib/types";

const statusOrder: Status[] = ["live", "partial", "deferred"];

export default function Explorer() {
  const [params, setParams] = useSearchParams();
  const theme = params.get("theme") ?? "all";
  const status = (params.get("status") as Status | "all" | null) ?? "all";
  const [query, setQuery] = useState("");

  const index = useMemo(() => buildProvisionIndex(provisions), []);

  const baseList = useMemo(() => {
    let list = provisions.slice();
    if (theme !== "all") {
      list = list.filter((p) => p.themes.includes(theme));
    }
    if (status !== "all") {
      list = list.filter((p) => p.status === status);
    }
    return list;
  }, [theme, status]);

  const filteredList = useMemo(() => {
    if (!query.trim()) {
      return baseList.sort(
        (a, b) =>
          statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status),
      );
    }
    const ids = new Set(baseList.map((p) => p.id));
    return index
      .search(query)
      .map((r) => r.item)
      .filter((p) => ids.has(p.id));
  }, [query, baseList, index]);

  function update(name: string, value: string) {
    const next = new URLSearchParams(params);
    if (value === "all") next.delete(name);
    else next.set(name, value);
    setParams(next, { replace: true });
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="eyebrow">Explorer</div>
        <h1 className="hero-h1 mt-2">All amended provisions</h1>
        <p className="lead mt-3">
          {provisions.length} provision cards. Filter by theme or status, or
          search the title, summary and statutory text.
        </p>
      </div>

      <section className="rounded-2xl border border-line bg-cream p-5">
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_220px_180px] gap-4 items-end">
          <label className="flex flex-col gap-1.5">
            <span className="eyebrow text-ink3">Search</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. waterfall, Rainbow Papers, 12A, restoration"
              className="w-full rounded-xl border border-accentLight bg-white px-4 py-2.5 text-[0.95rem] focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/10"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="eyebrow text-ink3">Theme</span>
            <select
              value={theme}
              onChange={(e) => update("theme", e.target.value)}
              className="rounded-xl border border-accentLight bg-white px-4 py-2.5 text-[0.95rem] focus:outline-none focus:border-ink"
            >
              <option value="all">All themes</option>
              {themes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="eyebrow text-ink3">Status</span>
            <select
              value={status}
              onChange={(e) => update("status", e.target.value)}
              className="rounded-xl border border-accentLight bg-white px-4 py-2.5 text-[0.95rem] focus:outline-none focus:border-ink"
            >
              <option value="all">All</option>
              <option value="live">Live</option>
              <option value="partial">Partial</option>
              <option value="deferred">Deferred</option>
            </select>
          </label>
        </div>
      </section>

      <p className="text-[0.85rem] text-ink3">
        <strong className="text-ink">{filteredList.length}</strong> provision
        {filteredList.length === 1 ? "" : "s"}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredList.map((p) => (
          <ProvisionCard key={p.id} provision={p} />
        ))}
      </div>
    </div>
  );
}
