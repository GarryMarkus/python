import { SITE_URL, GITHUB_REPO_URL } from "@/data/site";
import { DAYS, HUB_CMD_ITEMS, TRACKS } from "@/data/curriculum";
import { assetUrl } from "@/lib/assets";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
} from "@/components/CommandPalette";
import { EditorialContinueButton } from "@/components/EditorialProgress";
import { EditorialTopbar } from "@/components/EditorialTopbar";
import { EditorialReadingDesk } from "@/components/EditorialReadingDesk";
import { EditorialArchive } from "@/components/EditorialArchive";
import { SiteLink as Link } from "@/components/SiteLink";
import "./home-editorial.css";

export const metadata = { alternates: { canonical: SITE_URL } };

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

const EDITORIAL_PLATES = {
  python: {
    src: "/images/plates/plate-python.png",
    alt: "Memory diagram comparing a Python tuple of object references with a flat array of floats",
  },
  dsa: {
    src: "/images/plates/plate-dsa.png",
    alt: "Balanced binary search tree starting at root node 50 branching down to leaf values",
  },
  systems: {
    src: "/images/plates/plate-systems.png",
    alt: "Magnified B-Tree index cross-section showing a branch node pointing to sorted leaf nodes",
  },
  ai: {
    src: "/images/plates/plate-ai.png",
    alt: "Transformer block architecture showing embedding, Q/K/V/O attention matrices, MLP, and output layer",
  },
};

function cleanSub(sub = "") {
  return sub.replace(/\s*·\s*\d+\s+(Days?|Modules?)\s+Open$/i, "");
}

function getLatestNotes(days, limit = 5) {
  const pythonDesc = days.filter((d) => d.track === "python").reverse();
  const dsaDesc = days.filter((d) => d.track === "dsa").reverse();
  const picked = [];
  const maxLen = Math.max(pythonDesc.length, dsaDesc.length);
  for (let i = 0; i < maxLen && picked.length < limit; i += 1) {
    if (pythonDesc[i] && picked.length < limit) picked.push(pythonDesc[i]);
    if (dsaDesc[i] && picked.length < limit) picked.push(dsaDesc[i]);
  }
  return picked;
}

export default function HomePage() {
  const activeCount = TRACKS.filter((t) => t.roadmapTag === "ACTIVE").length;
  const latestNotes = getLatestNotes(DAYS, 5);

  const resumeItems = DAYS.map(({ slug, dayCode, checklistIds }) => ({
    slug,
    dayCode,
    checklistIds,
  }));

  const archiveDays = DAYS.map((day) => ({
    slug: day.slug,
    track: day.track,
    dayNumber: day.dayNumber,
    dayCode: day.dayCode,
    hubTitle: day.hubTitle,
    hubSummary: day.hubSummary,
    checklistIds: day.checklistIds,
    quizCount: day.quizQuestions.length,
    pdfHref: assetUrl(day.pdfHref),
  }));

  return (
    <div className="sub-home">
      <CommandPaletteProvider
        cmdPlaceholder="Search chapters, tracks, or concepts..."
        cmdItems={HUB_CMD_ITEMS}
      >
        <EditorialTopbar>
          <div className="book-topbar-inner">
            <BrandMark />

            <nav className="book-nav" aria-label="Primary">
              <a href="#tracks">Curriculum</a>
              <a href="#recent">Recent</a>
              <a href="#contents">Contents</a>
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
              <EditorialContinueButton
                days={resumeItems}
                label="Continue"
                className="book-btn-ink"
                showArrow={false}
              />
            </div>
          </div>

          <nav className="book-nav-mobile" aria-label="Sections">
            <a href="#tracks">Curriculum</a>
            <a href="#recent">Recent</a>
            <a href="#contents">Contents</a>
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
          <section className="book-hero" aria-label="Edition title">
            <p className="book-edition-label">Python · DSA · SQL · AI/ML</p>
            <h1 className="book-hero-title">Learn deeper. Build sharper.</h1>
            <p className="book-hero-deck">
              A visual study edition of worked diagrams, runnable scripts, and
              printable chapter booklets.
            </p>
            <div className="book-hero-actions">
              <EditorialContinueButton
                days={resumeItems}
                label="Continue Learning"
                className="book-btn-ink is-lg"
              />
              <a className="book-text-link" href="#contents">
                <span>Read the Contents</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="book-hero-facts">
              <span>{DAYS.length} chapters published</span>
              <span aria-hidden="true">·</span>
              <span>
                {activeCount} of {TRACKS.length} parts active
              </span>
              <span className="book-fact-sep" aria-hidden="true">·</span>
              <span>Color &amp; grayscale PDFs</span>
            </div>
          </section>

          <div className="book-folio">
            <section
              className="book-section"
              id="tracks"
              aria-label="Four-part curriculum"
            >
              <div className="book-section-head is-centered">
                <h2>Four-Part Curriculum</h2>
                <p>
                  {activeCount} of {TRACKS.length} parts open. Follow in order
                  or explore any roadmap.
                </p>
              </div>

              <ol className="book-gallery">
                {TRACKS.map((track, idx) => {
                  const isActive = track.roadmapTag === "ACTIVE";
                  const cleanTitle = track.roadmapTitle.replace(/^\d+\s*·\s*/, "");
                  const plate = EDITORIAL_PLATES[track.id];

                  return (
                    <li key={track.id} className="book-gallery-item">
                      <Link
                        className={`book-gallery-link${isActive ? " is-active" : " is-queued"}`}
                        href={`/tracks/${track.id}/`}
                      >
                        {plate ? (
                          <span className="book-plate-frame">
                            <img
                              className="book-plate-img"
                              src={assetUrl(plate.src)}
                              alt={plate.alt}
                              width={1200}
                              height={800}
                            />
                          </span>
                        ) : null}

                        <div className="book-gallery-meta">
                          <span className="book-gallery-part">
                            <span>Part {ROMAN[idx] ?? idx + 1}</span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`book-gallery-status${isActive ? " is-active" : ""}`}
                            >
                              {isActive ? "Active" : "Queued"}
                            </span>
                          </span>
                          <span className="book-gallery-count">
                            {isActive
                              ? track.moduleMeta.charAt(0) +
                                track.moduleMeta.slice(1).toLowerCase()
                              : "Upcoming"}
                          </span>
                        </div>

                        <h3 className="book-gallery-title">{cleanTitle}</h3>
                        <p className="book-gallery-desc">{track.tagline}</p>
                        <p className="book-gallery-topics">
                          {cleanSub(track.roadmapSub)}
                        </p>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>

            <section
              className="book-section"
              id="recent"
              aria-label="Recently added chapters and reading desk"
            >
              <div className="book-dispatches-spread">
                <div className="book-latest-block">
                  <div className="book-latest-head">
                    <h2>Recently Added</h2>
                    <a className="book-text-link" href="#contents">
                      <span>Full contents</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                  </div>

                  <ol className="book-dispatch-list">
                    {latestNotes.map((day, idx) => (
                      <li key={day.slug} className="book-dispatch-item">
                        <Link
                          className="book-dispatch-link"
                          href={`/days/${day.slug}/`}
                        >
                          <span className="book-dispatch-num" aria-hidden="true">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div className="book-dispatch-body">
                            <span className="book-dispatch-meta">
                              {day.track === "dsa" ? "DSA" : "Python"} ·{" "}
                              {day.dayCode}
                            </span>
                            <span className="book-dispatch-title">
                              {day.hubTitle}
                            </span>
                            <p className="book-dispatch-summary">
                              {day.hubSummary}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>

                <aside className="book-desk-aside" aria-label="Reading progress">
                  <EditorialReadingDesk days={resumeItems} />

                  <div className="book-desk-note">
                    <p className="book-kicker-plain">About This Edition</p>
                    <h3>Read, trace, run, repeat.</h3>
                    <p>
                      Each chapter pairs concise explanations with diagrams,
                      runnable scripts, and self-checks, plus matching color and
                      grayscale PDFs for print or tablet reading.
                    </p>
                  </div>
                </aside>
              </div>
            </section>

            <section
              className="book-section"
              id="contents"
              aria-label="Table of contents"
            >
              <div className="book-section-head">
                <h2>Table of Contents</h2>
                <Link className="book-text-link" href="/booklets/">
                  <span>Printable booklets</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>

              <EditorialArchive days={archiveDays} />
            </section>

            <footer className="book-colophon">
              <div className="book-colophon-brand">
                <BrandMark />
                <span className="book-colophon-note">
                  Keep building. Visual study notes for Python, DSA, SQL &amp;
                  AI/ML.
                </span>
              </div>

              <nav className="book-colophon-links" aria-label="Footer links">
                <a href="#tracks">Curriculum</a>
                <a href="#recent">Recent</a>
                <a href="#contents">Contents</a>
                <Link href="/booklets/">Booklets</Link>
                <a
                  href={`${GITHUB_REPO_URL}/tree/main/projects`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Scripts
                </a>
              </nav>
            </footer>
          </div>
          <div className="book-horizon-stage" aria-hidden="true" />
        </main>
      </CommandPaletteProvider>
    </div>
  );
}
