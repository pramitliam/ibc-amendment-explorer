import { NavLink, Link, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { siteConfig } from "../data/siteConfig";
import { FeedbackLink } from "./Feedback";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/tour", label: "Guided tour" },
  { to: "/map", label: "Map" },
  { to: "/timeline", label: "Timeline" },
  { to: "/explorer", label: "Explorer" },
  { to: "/sources", label: "Sources" },
  { to: "/about", label: "About" },
];

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col">
      <header className="no-print bg-canvas">
        <div className="shell pt-8">
          <div className="flex items-center justify-between gap-6 flex-wrap pb-4 border-b border-ink">
            <Link to="/" className="no-deco flex items-center gap-3 group">
              <span
                aria-hidden
                className="block h-7 w-7 rounded-lg shadow-[0_2px_6px_rgba(10,10,10,0.25)]"
                style={{
                  background:
                    "linear-gradient(135deg, #0a0a0a 0%, #ec4899 100%)",
                }}
              />
              <span className="font-semibold text-ink text-[0.95rem]">
                IBC Amendment Act 2026
                <span className="ml-1.5 font-normal text-ink3 text-[0.85rem]">
                  · Beginner&rsquo;s Explorer
                </span>
              </span>
            </Link>
            <nav className="flex flex-wrap gap-x-[18px] gap-y-2 text-[0.88rem]">
              {navItems.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) =>
                    `no-deco border-b border-transparent pb-1 transition ${
                      isActive
                        ? "text-ink border-ink"
                        : "text-ink2 hover:text-ink hover:border-ink"
                    }`
                  }
                >
                  {n.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className={`shell flex-1 ${isHome ? "pt-8 pb-24" : "py-10"}`}>
        {children}
      </main>

      <footer className="no-print mt-12 bg-canvas">
        <div className="shell border-t border-line pt-8 pb-12 space-y-4 text-[0.85rem] text-ink3">
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-baseline flex-wrap">
            <p className="max-w-prose">
              A learning resource. Not legal advice.{" "}
              <span className="text-ink2">
                Content drafted with AI assistance &mdash; always validate
                against primary law before acting.
              </span>
            </p>
            <p className="text-ink4">{siteConfig.versionLabel}</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-baseline flex-wrap">
            <FeedbackLink />
            <p>
              Content current to 26 May 2026 ·{" "}
              <Link to="/about" className="no-deco text-ink2 hover:text-ink underline decoration-dotted decoration-line">
                About this site
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
