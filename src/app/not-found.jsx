import { GITHUB_REPO_URL } from "@/data/site";
import { HUB_CMD_ITEMS } from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
} from "@/components/CommandPalette";
import { EditorialTopbar } from "@/components/EditorialTopbar";

export const metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found in this study edition.",
};

export default function NotFound() {
  return (
    <div className="ed-page">
      <CommandPaletteProvider
        cmdPlaceholder="Search chapters, tracks, or concepts..."
        cmdItems={HUB_CMD_ITEMS}
      >
        <EditorialTopbar>
          <div className="book-topbar-inner">
            <BrandMark />

            <nav className="book-nav" aria-label="Primary">
              <Link href="/#tracks">Curriculum</Link>
              <Link href="/#contents">Contents</Link>
              <Link href="/booklets/">Booklets</Link>
              <a
                href={`${GITHUB_REPO_URL}/tree/main/projects`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Scripts
              </a>
            </nav>

            <div className="book-topbar-actions">
              <CommandPaletteTrigger
                label={<span className="book-search-label">Search</span>}
                className="book-search-trigger"
              />
              <Link className="book-btn-ink" href="/">
                Home
              </Link>
            </div>
          </div>

          <nav className="book-nav-mobile" aria-label="Sections">
            <Link href="/#tracks">Curriculum</Link>
            <Link href="/#contents">Contents</Link>
            <Link href="/booklets/">Booklets</Link>
            <a
              href={`${GITHUB_REPO_URL}/tree/main/projects`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Scripts
            </a>
          </nav>
        </EditorialTopbar>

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
      </CommandPaletteProvider>
    </div>
  );
}
