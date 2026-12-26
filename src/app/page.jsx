import { SITE_URL, GITHUB_REPO_URL } from "@/data/site";
import { DAYS, HUB_CMD_ITEMS, TRACKS } from "@/data/curriculum";
import { assetUrl, getImageDimensions } from "@/lib/assets";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
} from "@/components/CommandPalette";
import { EditorialContinueButton } from "@/components/EditorialProgress";
import { EditorialReadingDesk } from "@/components/EditorialReadingDesk";
import { EditorialArchive } from "@/components/EditorialArchive";
import { SiteLink as Link } from "@/components/SiteLink";
import "./home-editorial.css";

export const metadata = { alternates: { canonical: SITE_URL } };

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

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
  const leadTrack = TRACKS[0];
  const leadDims = getImageDimensions(leadTrack.coverSrc);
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
        <header className="book-topbar">
          <div className="book-topbar-inner">
            <BrandMark />

            <nav className="book-nav" aria-label="Primary">
              <a href="#featured">Featured</a>
              <a href="#tracks">Curriculum</a>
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
            <a href="#featured">Featured</a>
            <a href="#tracks">Curriculum</a>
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
        </header>

        <main className="book-page-shell">
          <section className="book-hero" aria-label="Edition title">
            <div className="book-edition-row">
              <span className="book-edition-label">
                Python · DSA · SQL · AI/ML
              </span>
            </div>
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
                {activeCount} of {TRACKS.length} tracks active
              </span>
              <span aria-hidden="true">·</span>
              <span>Color &amp; grayscale PDFs</span>
            </div>
          </section>

          <div className="book-double-rule" aria-hidden="true" />

          <section
            className="book-frontispiece"
            id="featured"
            aria-label="Featured track and latest chapters"
          >
            <div className="book-lead-col">
              <Link className="book-lead-link" href={`/tracks/${leadTrack.id}/`}>
                <div className="book-lead-meta">
                  <span>Featured Part</span>
                  <span aria-hidden="true">·</span>
                  <span className="book-meta-live">{leadTrack.moduleMeta}</span>
                </div>
                <h2 className="book-lead-title">{leadTrack.moduleTitle}</h2>
                <figure className="book-lead-figure">
                  <span className="book-plate-frame">
                    <img
                      className="book-plate-img"
                      src={assetUrl(leadTrack.coverSrc)}
                      alt={leadTrack.coverAlt}
                      width={leadDims?.width}
                      height={leadDims?.height}
                    />
                  </span>
                  <figcaption className="book-plate-caption">
                    Plate 01 — {leadTrack.coverAlt}.
                  </figcaption>
                </figure>
                <p className="book-lead-excerpt">{leadTrack.tagline}</p>
              </Link>

              <div className="book-lead-foot">
                <span>
                  {leadTrack.roadmapSub.replace(
                    /\s*·\s*\d+\s+(Days?|Modules?)\s+Open$/i,
                    ""
                  )}
                </span>
                <Link className="book-text-link" href={`/tracks/${leadTrack.id}/`}>
                  <span>Open track</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="book-rail-col">
              <EditorialReadingDesk days={resumeItems} />

              <div className="book-latest-block">
                <div className="book-latest-head">
                  <h2>Recently Added</h2>
                  <a href="#contents">Full contents</a>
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
                            {day.track === "dsa" ? "DSA" : "Python"} · {day.dayCode}
                          </span>
                          <span className="book-dispatch-title">
                            {day.hubTitle}
                          </span>
                          <p className="book-dispatch-summary">{day.hubSummary}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <div className="book-single-rule" aria-hidden="true" />

          <section
            className="book-section"
            id="tracks"
            aria-label="Four-part curriculum"
          >
            <div className="book-section-head">
              <h2>Four-Part Curriculum</h2>
              <p>
                {activeCount} of {TRACKS.length} parts open — follow in sequence
                or jump to any roadmap.
              </p>
            </div>

            <ol className="book-syllabus">
              {TRACKS.map((track, idx) => {
                const dims = getImageDimensions(track.coverSrc);
                const isActive = track.roadmapTag === "ACTIVE";
                const cleanTitle = track.roadmapTitle.replace(/^\d+\s*·\s*/, "");

                return (
                  <li key={track.id} className="book-syllabus-row">
                    <Link
                      className={`book-syllabus-link${isActive ? " is-active" : " is-queued"}`}
                      href={`/tracks/${track.id}/`}
                    >
                      <div className="book-syllabus-roman">
                        <span className="book-roman-num">{ROMAN[idx] ?? idx + 1}</span>
                        <span
                          className={`book-syllabus-status${isActive ? " is-active" : ""}`}
                        >
                          {isActive ? "Active" : "Queued"}
                        </span>
                      </div>

                      <div className="book-syllabus-copy">
                        <h3 className="book-syllabus-title">{cleanTitle}</h3>
                        <p className="book-syllabus-desc">{track.tagline}</p>
                        <div className="book-syllabus-meta">
                          <span>{track.moduleMeta}</span>
                          <span className="book-meta-sep" aria-hidden="true">·</span>
                          <span>
                            {track.roadmapSub.replace(
                              /\s*·\s*\d+\s+(Days?|Modules?)\s+Open$/i,
                              ""
                            )}
                          </span>
                        </div>
                      </div>

                      <span className="book-plate-frame book-syllabus-plate-wrap">
                        <img
                          className="book-syllabus-plate"
                          src={assetUrl(track.coverSrc)}
                          alt={track.coverAlt}
                          width={dims?.width}
                          height={dims?.height}
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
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
                Keep building. Visual study notes for Python, DSA, SQL &amp; AI/ML.
              </span>
            </div>

            <nav className="book-colophon-links" aria-label="Footer links">
              <a href="#featured">Featured</a>
              <a href="#tracks">Curriculum</a>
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
        </main>
      </CommandPaletteProvider>
    </div>
  );
}
