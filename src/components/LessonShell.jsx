import { DAYS, getTrackById, lessonCommands } from "@/data/curriculum";
import { GITHUB_REPO_URL } from "@/data/site";
import { assetUrl } from "@/lib/assets";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
} from "@/components/CommandPalette";
import { EditorialTopbar } from "@/components/EditorialTopbar";
import { SidebarCheckpoint } from "@/components/CheckpointMeter";
import { SideOutline } from "@/components/SideOutline";
import { InlineText } from "@/components/InlineText";
import { QuizStepper } from "@/components/QuizStepper";
import { LessonChecklist } from "@/components/LessonChecklist";
import { SleekDrawer } from "@/components/LessonPrimitives";
import { SiteFooter } from "@/components/SiteFooter";

export function LessonShell({ day, pdfSizeBytes = null, children }) {
  const track = getTrackById(day.track);
  const sameTrackDays = DAYS.filter((d) => d.track === day.track);
  const pdfLabel =
    pdfSizeBytes && pdfSizeBytes > 0
      ? pdfSizeBytes >= 1024 * 1024
        ? `${(pdfSizeBytes / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.round(pdfSizeBytes / 1024)} KB`
      : null;

  return (
    <div className="ed-page">
      <CommandPaletteProvider
        cmdPlaceholder={day.cmdPlaceholder}
        cmdItems={lessonCommands(day)}
      >
        <EditorialTopbar>
          <div className="book-topbar-inner">
            <BrandMark />

            <nav className="book-nav" aria-label="Primary">
              <Link href="/">Home</Link>
              <Link href={`/tracks/${day.track}/`}>{track.filterTabLabel.replace(/^\d+\s+/, "")}</Link>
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
                label={<span className="book-search-label">Jump</span>}
                className="book-search-trigger"
              />
              {day.pagerNext ? (
                <Link className="book-btn-ink" href={day.pagerNext.href}>
                  Next
                </Link>
              ) : (
                <Link className="book-btn-ink" href={`/tracks/${day.track}/`}>
                  Roadmap
                </Link>
              )}
            </div>
          </div>

          <nav className="book-nav-mobile" aria-label="Navigation">
            <Link href="/">Home</Link>
            <Link href={`/tracks/${day.track}/`}>{track.numLabel}</Link>
            <Link href="/booklets/">Booklets</Link>
            <a href="#practice">Quiz</a>
          </nav>
        </EditorialTopbar>

        <main className="book-page-shell is-wide">
          <section className="book-hero is-subpage" aria-label={day.pageTitle}>
            <p className="book-edition-label">
              {day.dayCode} · {track.filterTabLabel.replace(/^\d+\s+/, "")}
            </p>
            <h1 className="book-hero-title">
              <InlineText parts={day.heroHeading} />
            </h1>
            {day.heroLead ? (
              <p className="book-hero-deck">
                <InlineText parts={day.heroLead} />
              </p>
            ) : null}

            <div className="lesson-hero-meta">
              {day.metaChips.map((chip, idx) => (
                <span key={chip.label}>
                  {idx > 0 ? <span className="lesson-meta-sep" aria-hidden="true">·</span> : null}
                  {chip.label}
                </span>
              ))}
            </div>

            {pdfSizeBytes && day.pdfHref ? (
              <div className="lesson-pdf-links">
                <a
                  className="book-text-link"
                  href={assetUrl(day.pdfHref)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Open PDF{pdfLabel ? ` (${pdfLabel})` : ""}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="book-text-link"
                  href={assetUrl(day.pdfGrayscaleHref)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Grayscale</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="book-text-link"
                  href={assetUrl(day.pdfHref)}
                  download
                >
                  <span>Download</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            ) : null}
          </section>

          <div className="book-folio">
            <nav className="lesson-mobile-pills" aria-label="Jump to section">
              {day.outline.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.pillLabel}
                </a>
              ))}
            </nav>

            <div className="lesson-folio-grid">
              <aside className="lesson-margin-nav" aria-label="Chapter outline">
                <Link className="lesson-margin-back" href={`/tracks/${day.track}/`}>
                  ← Back to {track.numLabel}
                </Link>

                <nav className="lesson-day-strip-ed" aria-label={`${track.numLabel} chapters`}>
                  {sameTrackDays.map((item) => {
                    const isCurrent = item.slug === day.slug;
                    const num = String(item.dayNumber).padStart(2, "0");
                    return (
                      <Link
                        key={item.slug}
                        href={`/days/${item.slug}/`}
                        className={`lesson-day-link${isCurrent ? " current" : ""}`}
                        aria-current={isCurrent ? "page" : undefined}
                        title={`${item.dayCode}: ${item.hubTitle}`}
                      >
                        {num}
                      </Link>
                    );
                  })}
                </nav>

                <div className="lesson-progress-ed">
                  <div className="lesson-progress-head">
                    <span>{day.dayCode}</span>
                  </div>
                  <SidebarCheckpoint ids={day.checklistIds} />
                </div>

                <SideOutline items={day.outline} />
              </aside>

              <article className="lesson-reader-col">
                <div className="wavy-divider">{day.dividerLabel}</div>

                {children}

                <section id="practice" className="note-section">
                  <h2>
                    <span className="sec-num">{day.quizSectionNum}</span>
                    {day.quizTitle}
                  </h2>

                  <QuizStepper
                    key={day.slug}
                    slug={day.slug}
                    questions={day.quizQuestions}
                  />

                  <h3>To-Do Checklist</h3>
                  <LessonChecklist items={day.checklistItems} />

                  <SleekDrawer title="Quick Revision Summary" pill="Recap">
                    <ul style={{ marginBottom: 0 }}>
                      {day.recapBullets.map((item, idx) => (
                        <li key={idx}>
                          <InlineText parts={item.lead} />{" "}
                          <InlineText parts={item.body} />
                        </li>
                      ))}
                    </ul>
                  </SleekDrawer>
                </section>

                <nav className="lesson-pager-ed" aria-label="Lesson navigation">
                  {day.pagerPrev ? (
                    <Link className="lesson-pager-link" href={day.pagerPrev.href}>
                      <span className="lesson-pager-dir">← Previous</span>
                      <span className="lesson-pager-title">{day.pagerPrev.title}</span>
                    </Link>
                  ) : (
                    <div className="lesson-pager-link is-muted">
                      <span className="lesson-pager-dir">Start of Track</span>
                      <span className="lesson-pager-title">{track.moduleTitle}</span>
                    </div>
                  )}

                  <Link
                    className="lesson-pager-link is-center"
                    href={`/tracks/${day.track}/`}
                  >
                    Roadmap
                  </Link>

                  {day.pagerNext ? (
                    <Link className="lesson-pager-link is-right" href={day.pagerNext.href}>
                      <span className="lesson-pager-dir">Next →</span>
                      <span className="lesson-pager-title">{day.pagerNext.title}</span>
                    </Link>
                  ) : (
                    <div className="lesson-pager-link is-right is-muted">
                      <span className="lesson-pager-dir">End of Published</span>
                      <span className="lesson-pager-title">More coming soon</span>
                    </div>
                  )}
                </nav>
              </article>
            </div>

            <SiteFooter />
          </div>
          <div className="book-horizon-stage" aria-hidden="true" />
        </main>
      </CommandPaletteProvider>
    </div>
  );
}
