import Disclaimer from "../components/Disclaimer";
import { FeedbackPanel } from "../components/Feedback";
import { siteConfig } from "../data/siteConfig";

export default function About() {
  return (
    <div className="space-y-12 max-w-prose">
      <div>
        <div className="eyebrow">About</div>
        <h1 className="hero-h1 mt-2">About this site</h1>
        <p className="lead mt-3">
          An interactive explorer for the Insolvency and Bankruptcy Code
          (Amendment) Act, 2026 (Act 6 of 2026) and the Ministry of Corporate
          Affairs commencement notification S.O. 2625(E) dated 22 May 2026.
        </p>
      </div>

      {/* Prominent AI/experimental notice */}
      <section className="rounded-hero border-2 border-accent bg-accentBg p-6 sm:p-7">
        <div className="eyebrow text-accentDark">Important to know first</div>
        <h2 className="panel-h2 mt-2 text-ink">
          AI-generated. Experimental. Educational.
        </h2>
        <p className="text-[0.95rem] text-ink2 leading-7 mt-3">
          {siteConfig.aiNoticeShort}
        </p>
        <p className="text-[0.95rem] text-ink2 leading-7 mt-3">
          This site exists to get readers interested in the changes, to
          orient them to the architecture of the amended Code, and to point
          them at credible secondary commentary. It does not replace primary
          law and is not a substitute for qualified legal advice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="panel-h2">What is here</h2>
        <ul className="list-disc pl-5 space-y-2 text-[0.95rem] leading-7 text-ink2">
          <li>
            A provision card for every amended IBC section identified in the
            Amendment Act &mdash; with before/after diff, plain-English
            summary, role-tagged practitioner notes, and primary sources.
          </li>
          <li>
            A role-based three-step tour that surfaces a curated module path
            for the way you&rsquo;ll use the IBC (resolution applicant, RP,
            liquidator, CoC member, OC, advisor, or interested observer).
          </li>
          <li>
            A theme-based at-a-glance map showing what is live versus what is
            deferred under MCA notification S.O. 2625(E).
          </li>
          <li>
            A curated reading list (sources) covering the gazette, the
            regulations, leading firm and legal-press analyses, and academic
            commentary.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="panel-h2">Coverage status</h2>
        <p className="text-[0.95rem] text-ink2 leading-7">
          Cards for the live and partial provisions of the Amendment Act
          (covering 54 of 67 amending sections) have been populated with full
          diffs and practitioner notes. Cards for the deferred provisions
          (13 of 67) remain as stubs &mdash; they carry the correct status,
          theme and cross-references but their bodies are flagged
          &lsquo;stub &mdash; body pending&rsquo;. They will be filled in
          progressively as MCA notifies those provisions into force.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="panel-h2">Methodology</h2>
        <ul className="list-disc pl-5 space-y-2 text-[0.95rem] leading-7 text-ink2">
          <li>
            Statutory text is sourced from the IBBI mirror of the Amendment
            Act gazette PDF and from India Code&rsquo;s consolidated IBC. The
            &lsquo;prior&rsquo; text on each card reflects the pre-2026
            position (the IBC as amended through 2019/2021, where relevant)
            so that the diff highlights only the 2026 change, not historical
            amendments.
          </li>
          <li>
            Practitioner notes draw on leading firm and legal-press analyses
            listed on the Sources page. Each card&rsquo;s &lsquo;go
            deeper&rsquo; links point back to those.
          </li>
          <li>
            The notified-versus-deferred split is per the 22 May 2026
            commencement notification; always check MCA for any subsequent
            notifications before acting on a specific provision.
          </li>
          <li>
            Content was drafted with AI assistance and reviewed for
            consistency, but has not been independently legally vetted.
            Treat each card as a starting point, not a final word.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="panel-h2">How to contribute corrections</h2>
        <p className="text-[0.95rem] text-ink2 leading-7">
          The fastest route is the feedback panel at the bottom of this page
          or the feedback link at the foot of any provision card. The link
          opens a pre-filled email capturing the page and provision context
          &mdash; no need to copy anything across. Specific corrections
          (a wrong statutory reference, a stale link, a card that needs to
          be promoted from stub to anchor) are particularly welcome.
        </p>
      </section>

      <section>
        <h2 className="panel-h2 mb-4">Full disclaimers</h2>
        <Disclaimer />
      </section>

      <FeedbackPanel context="About page" />
    </div>
  );
}
