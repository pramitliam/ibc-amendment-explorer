import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { roles } from "../data/roles";
import { provisions, provisionById } from "../data/provisions";
import type { RoleId } from "../lib/types";
import StatusChip from "../components/StatusChip";

type Step = 1 | 2 | 3;

const processOptions = [
  { id: "all", label: "All" },
  { id: "cirp", label: "CIRP" },
  { id: "liquidation", label: "Liquidation" },
  { id: "ppirp", label: "PPIRP" },
  { id: "personal-guarantor", label: "Personal Guarantor" },
  { id: "voluntary", label: "Voluntary Liquidation" },
  { id: "cross-border", label: "Cross-border (deferred)" },
  { id: "group", label: "Group insolvency (deferred)" },
];

export default function Tour() {
  const [step, setStep] = useState<Step>(1);
  const [role, setRole] = useState<RoleId | null>(null);
  const [process, setProcess] = useState<string>("all");

  const selectedRole = role ? roles.find((r) => r.id === role) : null;
  const path = useMemo(() => {
    if (!selectedRole) return [];
    return selectedRole.modules
      .map((id) => provisionById(id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [selectedRole]);

  const explore = useMemo(() => {
    if (path.length === 0) return [];
    const themesInPath = new Set(path.flatMap((p) => p.themes));
    const ids = new Set(path.map((p) => p.id));
    return provisions
      .filter(
        (p) =>
          !ids.has(p.id) && p.themes.some((t) => themesInPath.has(t)),
      )
      .slice(0, 8);
  }, [path]);

  return (
    <div className="space-y-8">
      <Stepper step={step} role={role} onJump={(s) => setStep(s)} />

      {step === 1 ? (
        <section className="space-y-6">
          <div>
            <h1 className="panel-h2">Which best describes you?</h1>
            <p className="lead mt-3">
              Pick the role closest to how you will use this site. You can
              change it later.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map((r) => {
              const selected = role === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => {
                    setRole(r.id);
                    setStep(2);
                  }}
                  className={`card-interactive text-left ${
                    selected
                      ? "!border-ink !bg-cream shadow-[inset_0_0_0_2px_#0a0a0a]"
                      : ""
                  }`}
                >
                  <div className="font-semibold text-ink">{r.label}</div>
                  <p className="text-[0.88rem] text-ink3 mt-1.5 leading-relaxed">
                    {r.blurb}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="space-y-6">
          <div>
            <h1 className="panel-h2">
              Which process are you most focused on?
            </h1>
            <p className="lead mt-3">
              Optional. Will surface deferred provisions only if you pick one
              that is not yet in force.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {processOptions.map((p) => (
              <button
                key={p.id}
                onClick={() => setProcess(p.id)}
                className={`rounded-chip border px-3.5 py-1.5 text-[0.85rem] transition ${
                  process === p.id
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-ink2 hover:border-ink hover:text-ink"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setStep(3)} className="btn-primary">
              See my path
            </button>
            <button onClick={() => setStep(1)} className="btn-secondary">
              Back
            </button>
          </div>
        </section>
      ) : null}

      {step === 3 && selectedRole ? (
        <section className="space-y-8">
          <div>
            <h1 className="panel-h2">
              Your path · {selectedRole.label}
            </h1>
            <p className="lead mt-3">
              {path.length} modules in the order practitioners in your role
              typically want to learn them. Click any row to open the full
              provision card.
            </p>
          </div>
          <ol className="space-y-2">
            {path.map((p, i) => (
              <li key={p.id}>
                <Link
                  to={`/explorer/${p.id}`}
                  className="no-deco module-row group"
                >
                  <span className="module-num">{i + 1}</span>
                  <div className="min-w-0">
                    <div className="font-semibold text-ink truncate">
                      {p.ibcSection}
                    </div>
                    <div className="text-[0.85rem] text-ink3 mt-0.5">
                      {p.oneLine}
                    </div>
                  </div>
                  <StatusChip status={p.status} />
                </Link>
              </li>
            ))}
          </ol>

          {explore.length > 0 ? (
            <section>
              <div className="eyebrow mb-3">Want to explore further?</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {explore.map((p) => (
                  <Link
                    key={p.id}
                    to={`/explorer/${p.id}`}
                    className="no-deco card-interactive"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-ink">{p.ibcSection}</span>
                      <StatusChip status={p.status} />
                    </div>
                    <p className="text-[0.88rem] text-ink3 mt-2 leading-relaxed">
                      {p.oneLine}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <div className="flex gap-3 pt-2">
            <button onClick={() => setStep(1)} className="btn-secondary">
              Start over
            </button>
          </div>
          {/* process selection captured for future filtering use */}
          <div className="text-[0.75rem] text-ink4">
            Process focus: {process}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function Stepper({
  step,
  role,
  onJump,
}: {
  step: Step;
  role: RoleId | null;
  onJump: (s: Step) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 text-[0.82rem] text-ink3 items-center">
      <button
        onClick={() => onJump(1)}
        className={step === 1 ? "step-active" : step > 1 ? "step-done" : "step"}
      >
        <span className="font-semibold">Step 1</span>
        <span>· Your role</span>
      </button>
      <span className="text-ink3" aria-hidden>›</span>
      <button
        onClick={() => role && onJump(2)}
        disabled={!role}
        className={`${step === 2 ? "step-active" : step > 2 ? "step-done" : "step"} ${
          !role ? "opacity-40 cursor-not-allowed" : ""
        }`}
      >
        <span className="font-semibold">Step 2</span>
        <span>· Process focus</span>
      </button>
      <span className="text-ink3" aria-hidden>›</span>
      <button
        onClick={() => role && onJump(3)}
        disabled={!role}
        className={`${step === 3 ? "step-active" : "step"} ${
          !role ? "opacity-40 cursor-not-allowed" : ""
        }`}
      >
        <span className="font-semibold">Step 3</span>
        <span>· Your path</span>
      </button>
      <span className="grow" />
      <Link
        to="/explorer"
        className="no-deco text-[0.82rem] text-ink2 hover:text-ink underline decoration-dotted decoration-line"
      >
        Skip the tour
      </Link>
    </div>
  );
}
