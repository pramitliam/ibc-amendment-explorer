import { roles } from "../data/roles";
import type { RoleId } from "../lib/types";

export default function RoleChip({
  role,
  active = true,
}: {
  role: RoleId;
  active?: boolean;
}) {
  const r = roles.find((x) => x.id === role);
  if (!r) return null;
  const cls = active
    ? "border-accentLight bg-accentBg text-accentDark"
    : "border-line bg-white text-ink4";
  return (
    <span
      className={`inline-flex items-center rounded-chip border px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.05em] ${cls}`}
      title={r.blurb}
    >
      {r.label}
    </span>
  );
}
