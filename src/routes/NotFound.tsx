import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="space-y-4 text-center py-12 max-w-prose mx-auto">
      <div className="eyebrow">404</div>
      <h1 className="hero-h1">Not found</h1>
      <p className="text-ink2">That route doesn&rsquo;t exist on this site.</p>
      <Link to="/" className="btn-secondary no-deco inline-flex">
        Back to home
      </Link>
    </div>
  );
}
