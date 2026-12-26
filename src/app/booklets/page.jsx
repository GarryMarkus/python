import { pageMetadata } from "@/data/site";
import { getBookletGroups } from "@/lib/booklets";
import { SiteHeader } from "@/components/SiteHeader";
import { BookletsIndex } from "@/components/BookletsIndex";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = pageMetadata(
  "/booklets/",
  "Chapter Index",
  "Printable LaTeX PDF chapter booklets synced with every published Python & AI/ML day course."
);

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return null;
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

export default function BookletsPage() {
  const groups = getBookletGroups();
  const totalCount = groups.reduce((sum, g) => sum + g.booklets.length, 0);
  const totalBytes = groups.reduce(
    (sum, g) => sum + g.booklets.reduce((s, b) => s + (b.sizeBytes || 0), 0),
    0
  );
  const sizeText = formatBytes(totalBytes);

  return (
    <div className="ed-page">
      <SiteHeader />

      <main className="book-page-shell">
          <section className="book-hero is-subpage" aria-label="Chapter index">
            <p className="book-edition-label">Printable Editions</p>
            <h1 className="book-hero-title">Chapter Index</h1>
            <p className="book-hero-deck">
              Print-ready color and grayscale PDF booklets paired with every
              published chapter.
            </p>
            <div className="book-hero-facts">
              <span>{totalCount} booklets</span>
              <span aria-hidden="true">·</span>
              <span>
                {groups.length} active {groups.length === 1 ? "part" : "parts"}
              </span>
              {sizeText ? (
                <>
                  <span className="book-fact-sep" aria-hidden="true">·</span>
                  <span>{sizeText} total</span>
                </>
              ) : null}
            </div>
          </section>

          <div className="book-folio">
            <BookletsIndex groups={groups} />
            <SiteFooter />
          </div>
          <div className="book-horizon-stage" aria-hidden="true" />
        </main>
    </div>
  );
}
