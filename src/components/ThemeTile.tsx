import { Link } from "react-router-dom";
import type { Theme, Provision } from "../lib/types";

export default function ThemeTile({
  theme,
  provisions,
}: {
  theme: Theme;
  provisions: Provision[];
}) {
  const inTheme = provisions.filter((p) => p.themes.includes(theme.id));
  const total = inTheme.length;
  const liveCount = inTheme.filter((p) => p.status === "live").length;
  const partialCount = inTheme.filter((p) => p.status === "partial").length;

  const allLive = total > 0 && liveCount === total;
  const allDeferred =
    total > 0 && liveCount === 0 && partialCount === 0;

  const bandClass = allLive
    ? "bg-statusLive"
    : allDeferred
    ? "bg-statusDeferred"
    : "bg-gradient-to-r from-statusLive via-statusPartial to-statusDeferred";

  const badge = allLive ? "All live" : allDeferred ? "All deferred" : "Partial";
  const badgeCls = allLive
    ? "text-statusLive border-statusLiveBorder bg-statusLiveBg"
    : allDeferred
    ? "text-statusDeferred border-statusDeferredBorder bg-statusDeferredBg"
    : "text-statusPartial border-statusPartialBorder bg-statusPartialBg";

  return (
    <Link
      to={`/explorer?theme=${theme.id}`}
      className="no-deco card-interactive flex flex-col gap-3 relative overflow-hidden"
    >
      <div className={`h-1.5 -mt-5 -mx-5 ${bandClass}`} aria-hidden />
      <div>
        <h3 className="font-semibold text-ink text-[0.98rem]">
          {theme.name}
        </h3>
        <p className="text-[0.85rem] text-ink3 mt-1.5 leading-relaxed">
          {theme.blurb}
        </p>
      </div>
      <div className="mt-auto flex items-center justify-between">
        <span className={`inline-flex items-center rounded-chip border px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.06em] ${badgeCls}`}>
          {badge}
        </span>
        <span className="text-[0.78rem] text-ink3">
          {liveCount} of {total} live
        </span>
      </div>
    </Link>
  );
}
