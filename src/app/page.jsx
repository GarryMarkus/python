import { SITE_URL, GITHUB_REPO_URL } from "@/data/site";
import { DAYS, HUB_CMD_ITEMS, TRACKS } from "@/data/curriculum";
import { assetUrl, getImageDimensions } from "@/lib/assets";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
} from "@/components/CommandPalette";
import { EditorialContinueButton } from "@/components/EditorialProgress";
import { EditorialArchive } from "@/components/EditorialArchive";
import { SiteLink as Link } from "@/components/SiteLink";
import "./home-editorial.css";

export const metadata = { alternates: { canonical: SITE_URL } };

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

  const resumeItems = DAYS.map(({ slug, checklistIds }) => ({
    slug,
    checklistIds,
  }));

  const archiveDays = DAYS.map((day) => ({
    slug: day.slug,
    track: day.track,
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
        cmdPlaceholder="Search tracks, notes, or concepts..."
        cmdItems={HUB_CMD_ITEMS}
      >
        <header className="sub-masthead">
          <div className="sub-masthead-inner">
            <div className="sub-masthead-brand">
              <BrandMark />
            </div>

            <nav className="sub-nav" aria-label="Primary">
              <a href="#latest">Latest</a>
              <a href="#tracks">Tracks</a>
              <a href="#notes">Archive</a>
              <Link href="/booklets/">Booklets</Link>
              <a
                href={`${GITHUB_REPO_URL}/tree/main/projects`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Scripts
              </a>
            </nav>

            <div className="sub-masthead-actions">
              <CommandPaletteTrigger
                label={<span className="sub-search-label">Search</span>}
                className="sub-search-trigger"
              />
              <EditorialContinueButton
                days={resumeItems}
                label="Continue"
                className="sub-btn-primary"
                showArrow={false}
              />
            </div>
          </div>

          <nav className="sub-nav-mobile" aria-label="Sections">
            <a href="#latest">Latest</a>
            <a href="#tracks">Tracks</a>
            <a href="#notes">Archive</a>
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

        <main className="sub-page-shell">
          <section className="sub-hero" aria-label="Publication introduction">
            <p className="sub-kicker">Python · DSA · SQL · AI/ML</p>
            <h1 className="sub-hero-title">Learn deeper. Build sharper.</h1>
            <p className="sub-hero-lead">
              Structured visual study notes, worked diagrams, printable PDF
              booklets, and runnable scripts.
            </p>
            <div className="sub-hero-actions">
              <EditorialContinueButton days={resumeItems} />
              <Link className="sub-btn-quiet" href="/booklets/">
                <span>Browse Booklets</span>
              </Link>
            </div>
            <div className="sub-hero-meta">
              <span>{DAYS.length} published notes</span>
              <span className="sub-meta-dot" aria-hidden="true">·</span>
              <span>{activeCount} of {TRACKS.length} tracks active</span>
              <span className="sub-meta-dot" aria-hidden="true">·</span>
              <span>Color &amp; grayscale PDFs</span>
            </div>
          </section>

          <section className="sub-section" id="latest" aria-label="Featured track and latest notes">
            <div className="sub-featured-grid">
              <Link className="sub-lead-link" href={`/tracks/${leadTrack.id}/`}>
                <article className="sub-lead-card">
                  <div className="sub-lead-media">
                    <img
                      src={assetUrl(leadTrack.coverSrc)}
                      alt={leadTrack.coverAlt}
                      width={leadDims?.width}
                      height={leadDims?.height}
                    />
                  </div>
                  <div className="sub-lead-kicker">
                    <span>{leadTrack.numLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="sub-status-inline">
                      {leadTrack.moduleMeta}
                    </span>
                  </div>
                  <h2 className="sub-lead-title">{leadTrack.moduleTitle}</h2>
                  <p className="sub-lead-excerpt">{leadTrack.tagline}</p>
                  <footer className="sub-lead-foot">
                    <span>{leadTrack.roadmapSub}</span>
                    <span className="sub-lead-cta">
                      <span>Open track</span>
                      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </span>
                  </footer>
                </article>
              </Link>

              <aside className="sub-latest-rail" aria-label="Latest published notes">
                <div className="sub-rail-heading">
                  <h2>Latest Notes</h2>
                  <a href="#notes">See all</a>
                </div>
                <ol className="sub-latest-list">
                  {latestNotes.map((day) => (
                    <li key={day.slug} className="sub-latest-item">
                      <Link className="sub-latest-link" href={`/days/${day.slug}/`}>
                        <span className="sub-latest-meta">
                          <span>{day.track === "dsa" ? "DSA" : "Python"}</span>
                          <span aria-hidden="true">·</span>
                          <span>{day.dayCode}</span>
                        </span>
                        <span className="sub-latest-title">{day.hubTitle}</span>
                        <p className="sub-latest-summary">{day.hubSummary}</p>
                      </Link>
                    </li>
                  ))}
                </ol>
              </aside>
            </div>
          </section>

          <section className="sub-section" id="tracks" aria-label="Learning tracks">
            <div className="sub-section-head">
              <h2>Curriculum Tracks</h2>
              <span className="sub-section-count">
                {activeCount} / {TRACKS.length} active
              </span>
            </div>

            <div className="sub-tracks-grid">
              {TRACKS.map((track) => {
                const dims = getImageDimensions(track.coverSrc);
                const isActive = track.roadmapTag === "ACTIVE";
                const cleanTitle = track.roadmapTitle.replace(/^\d+\s*·\s*/, "");

                return (
                  <Link
                    key={track.id}
                    className={`sub-track-link${isActive ? " is-active" : " is-queued"}`}
                    href={`/tracks/${track.id}/`}
                  >
                    <article className="sub-track-card">
                      <img
                        className="sub-track-media"
                        src={assetUrl(track.coverSrc)}
                        alt={track.coverAlt}
                        width={dims?.width}
                        height={dims?.height}
                      />
                      <header className="sub-track-header">
                        <div className="sub-track-kicker">
                          <span>{track.numLabel}</span>
                          <span
                            className={`sub-track-pill${isActive ? " is-active" : ""}`}
                          >
                            {isActive ? (
                              <span className="sub-track-pill-dot" aria-hidden="true" />
                            ) : null}
                            <span>{isActive ? "Active" : "Queued"}</span>
                          </span>
                        </div>
                        <h3 className="sub-track-title">{cleanTitle}</h3>
                      </header>
                      <p className="sub-track-desc">{track.tagline}</p>
                      <footer className="sub-track-footer">
                        <span>{track.moduleMeta}</span>
                        <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M7 17 17 7M7 7h10v10" />
                        </svg>
                      </footer>
                    </article>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="sub-section" id="notes" aria-label="Notes archive">
            <div className="sub-section-head">
              <h2>Notes Archive</h2>
              <Link className="sub-section-link" href="/booklets/">
                <span>Printable index</span>
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </Link>
            </div>

            <EditorialArchive days={archiveDays} />
          </section>

          <footer className="sub-footer">
            <div className="sub-footer-brand">
              <BrandMark />
              <span className="sub-footer-motto">
                Keep building. Visual study notes for Python &amp; AI/ML.
              </span>
            </div>

            <nav className="sub-footer-links" aria-label="Footer links">
              <a href="#tracks">Tracks</a>
              <a href="#notes">Archive</a>
              <Link href="/booklets/">Chapter Index</Link>
              <a
                href={`${GITHUB_REPO_URL}/tree/main/projects`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Practice Scripts
              </a>
            </nav>
          </footer>
        </main>
      </CommandPaletteProvider>
    </div>
  );
}
