import { useMemo, useState } from "react";
import { sources } from "../data/sources";
import { buildSourceIndex } from "../lib/search";
import type { CompendiumCategory, CompendiumTier } from "../lib/types";

const categoryLabels: Record<CompendiumCategory, string> = {
  "primary-law": "Primary law",
  "adjacent-law": "Adjacent law",
  "government-regulator": "Government & regulator",
  "indian-law-firms": "Indian law firms",
  "big-four": "Big Four & restructuring specialists",
  "academic-civil-society": "Academic & civil society",
  "legal-press-experts": "Legal press & experts",
  "international-firms": "International firms",
};

const tierLabels: Record<CompendiumTier, string> = {
  binding: "Binding",
  "tier-1": "T1",
  "tier-2": "T2",
  "tier-3": "T3",
};

const tierClass: Record<CompendiumTier, string> = {
  binding: "tier-binding",
  "tier-1": "tier-1",
  "tier-2": "tier-2",
  "tier-3": "tier-3",
};

export default function Sources() {
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<Set<CompendiumCategory>>(
    new Set(),
  );
  const [tiers, setTiers] = useState<Set<CompendiumTier>>(new Set());

  const index = useMemo(() => buildSourceIndex(sources), []);

  const list = useMemo(() => {
    let base = sources.slice();
    if (categories.size > 0)
      base = base.filter((s) => categories.has(s.category));
    if (tiers.size > 0) base = base.filter((s) => tiers.has(s.tier));
    if (!query.trim()) return base;
    const ids = new Set(base.map((s) => s.id));
    return index
      .search(query)
      .map((r) => r.item)
      .filter((s) => ids.has(s.id));
  }, [query, categories, tiers, index]);

  function toggleCategory(c: CompendiumCategory) {
    setCategories((prev) => {
      const next = new Set(prev);
      next.has(c) ? next.delete(c) : next.add(c);
      return next;
    });
  }
  function toggleTier(t: CompendiumTier) {
    setTiers((prev) => {
      const next = new Set(prev);
      next.has(t) ? next.delete(t) : next.add(t);
      return next;
    });
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="eyebrow">Sources</div>
        <h1 className="hero-h1 mt-2">The curated reading list</h1>
        <p className="lead mt-3">
          The reading list behind every &lsquo;go deeper&rsquo; link on this
          site. The full annotated walkthrough lives in the compendium &mdash;
          this table is the searchable index.
        </p>
        <a
          href="./IBC-Compendium.md"
          target="_blank"
          rel="noreferrer noopener"
          className="btn-secondary no-deco mt-5"
        >
          Open compendium document ↗
        </a>
      </div>

      <section className="rounded-2xl border border-line bg-cream p-5 space-y-4">
        <label className="block">
          <span className="eyebrow text-accentDark">Search</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Title, publisher, value note"
            className="mt-2 w-full rounded-xl border border-accentLight bg-white px-4 py-2.5 text-[0.95rem] focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/10"
          />
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="eyebrow text-accentDark">Category</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(Object.keys(categoryLabels) as CompendiumCategory[]).map((c) => (
                <button
                  key={c}
                  onClick={() => toggleCategory(c)}
                  className={`rounded-chip border px-3 py-1 text-[0.82rem] transition ${
                    categories.has(c)
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-white text-ink2 hover:border-ink hover:text-ink"
                  }`}
                >
                  {categoryLabels[c]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="eyebrow text-accentDark">Tier</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(Object.keys(tierLabels) as CompendiumTier[]).map((t) => (
                <button
                  key={t}
                  onClick={() => toggleTier(t)}
                  className={`rounded-chip border px-3 py-1 text-[0.82rem] transition ${
                    tiers.has(t)
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-white text-ink2 hover:border-ink hover:text-ink"
                  }`}
                >
                  {tierLabels[t]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <p className="text-[0.85rem] text-ink3">
        <strong className="text-ink">{list.length}</strong> entr
        {list.length === 1 ? "y" : "ies"}
      </p>

      <div className="space-y-2">
        {list.map((s) => (
          <div key={s.id} className="source-row">
            <span className={tierClass[s.tier]}>{tierLabels[s.tier]}</span>
            <div className="body min-w-0">
              <div className="text-[0.78rem] uppercase tracking-[0.04em] text-ink3 font-medium">
                {s.publisher}
              </div>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer noopener"
                className="no-deco font-semibold text-ink text-[0.98rem] leading-snug block mt-0.5 hover:underline decoration-ink"
              >
                {s.title}
              </a>
              <p className="text-[0.85rem] text-ink2 mt-1.5 leading-relaxed">
                {s.value}
              </p>
              <div className="text-[0.78rem] text-ink4 mt-2">
                <span>{s.date}</span>
                <span className="mx-2 text-line">·</span>
                <span>{categoryLabels[s.category]}</span>
              </div>
            </div>
            <a
              href={s.url}
              target="_blank"
              rel="noreferrer noopener"
              className="no-deco text-ink2 hover:text-ink font-medium text-[0.85rem] whitespace-nowrap mt-0.5"
              aria-label={`Open ${s.title} in a new tab`}
            >
              Open ↗
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
