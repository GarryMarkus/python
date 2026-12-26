import { SiteLink as Link } from "@/components/SiteLink";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found in this study edition.",
};

export default function NotFound() {
  return (
    <div className="ed-page">
      <SiteHeader />

      <main className="book-page-shell">
          <section className="errata-stage" aria-label="Page not found">
            <p className="book-edition-label">Errata · Missing Leaf</p>
            <p className="errata-numeral" aria-hidden="true">
              404
            </p>
            <h1 className="errata-title">This page is missing from the edition.</h1>
            <p className="errata-copy">
              The address you opened does not exist here, or the chapter may have
              moved to a new spot in the table of contents.
            </p>

            <div className="book-hero-actions">
              <Link className="book-btn-ink is-lg" href="/">
                <span>Return Home</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link className="book-text-link" href="/booklets/">
                <span>Chapter Index</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <nav className="errata-links" aria-label="Suggested pages">
              <Link className="book-text-link" href="/tracks/python/">
                Python Foundations
              </Link>
              <Link className="book-text-link" href="/tracks/dsa/">
                Data Structures &amp; Algos
              </Link>
              <Link className="book-text-link" href="/tracks/systems/">
                SQL &amp; Data Systems
              </Link>
              <Link className="book-text-link" href="/tracks/ai/">
                AI Engineering
              </Link>
            </nav>
          </section>

          <div className="book-horizon-stage" aria-hidden="true" />
        </main>
    </div>
  );
}
