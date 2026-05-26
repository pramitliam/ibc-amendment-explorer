import { Link, useParams } from "react-router-dom";
import { provisionById } from "../data/provisions";
import ProvisionCard from "../components/ProvisionCard";

export default function ProvisionDetail() {
  const { sectionId } = useParams<{ sectionId: string }>();
  const provision = sectionId ? provisionById(sectionId) : undefined;

  if (!provision) {
    return (
      <div className="space-y-4 max-w-prose">
        <h1 className="hero-h1">Not found</h1>
        <p className="text-ink2">
          No provision card exists for &ldquo;{sectionId}&rdquo;.
        </p>
        <Link to="/explorer" className="btn-secondary no-deco">
          Back to the explorer
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/explorer"
        className="no-deco inline-flex items-center text-[0.85rem] text-ink2 hover:text-ink"
      >
        ← Back to explorer
      </Link>
      <ProvisionCard provision={provision} expanded />
    </div>
  );
}
