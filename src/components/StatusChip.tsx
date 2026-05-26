import type { Status } from "../lib/types";

const variants: Record<Status, { label: string; classes: string }> = {
  live: {
    label: "Live · 26 May 2026",
    classes:
      "border-statusLiveBorder bg-statusLiveBg text-statusLive",
  },
  deferred: {
    label: "Deferred",
    classes:
      "border-statusDeferredBorder bg-statusDeferredBg text-statusDeferred",
  },
  partial: {
    label: "Partial",
    classes:
      "border-statusPartialBorder bg-statusPartialBg text-statusPartial",
  },
};

export default function StatusChip({
  status,
  note,
}: {
  status: Status;
  note?: string;
}) {
  const v = variants[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-chip border px-2.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.06em] ${v.classes}`}
      title={note}
    >
      <span
        className="inline-block h-1.5 w-1.5 rounded-full bg-current"
        aria-hidden
      />
      {v.label}
    </span>
  );
}
