import { DAYS, getTrackById, lessonCommands } from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
  GitHubIconButton,
} from "@/components/CommandPalette";
import { SidebarCheckpoint } from "@/components/CheckpointMeter";
import { SideOutline } from "@/components/SideOutline";
import { InlineText } from "@/components/InlineText";
import { QuizStepper } from "@/components/QuizStepper";
import { LessonChecklist } from "@/components/LessonChecklist";
import { SleekDrawer } from "@/components/LessonPrimitives";

export function LessonShell({ day, children }) {
  const track = getTrackById(day.track);
  const sameTrackDays = DAYS.filter((d) => d.track === day.track);

  return (
    <CommandPaletteProvider
      cmdPlaceholder={day.cmdPlaceholder}
      cmdItems={lessonCommands(day)}
    >
      <div className="lesson-shell">
        <aside className="lesson-sidebar" aria-label="Lesson navigation">
          <div className="side-top-row">
            <BrandMark />
            <CommandPaletteTrigger
              label="Jump"
              className="btn-icon side-jump-btn"
            />
          </div>

          <nav className="side-day-strip" aria-label={`${track.numLabel} days`}>
            <Link
              className="side-roadmap-btn"
              href={`/tracks/${day.track}/`}
              title={`Back to ${track.numLabel} roadmap`}
              aria-label={`Back to ${track.numLabel} roadmap`}
            >
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </Link>
            <div className="side-day-pills">
              {sameTrackDays.map((item) => {
                const isCurrent = item.slug === day.slug;
                const num = String(item.dayNumber).padStart(2, "0");
                return (
                  <Link
                    key={item.slug}
                    href={`/days/${item.slug}/`}
                    className={`side-day-pill${isCurrent ? " current" : ""}`}
                    aria-current={isCurrent ? "page" : undefined}
                    title={`${item.dayCode}: ${item.hubTitle}`}
                    aria-label={`${item.dayCode}: ${item.hubTitle}`}
                  >
                    {num}
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="side-outline-head">
            <span>{day.dayCode}</span>
            <SidebarCheckpoint ids={day.checklistIds} />
          </div>

          <SideOutline items={day.outline} />
        </aside>

        <main className="lesson-main">
          <div className="lesson-mobile-masthead">
            <div className="page-masthead-left">
              <BrandMark pill={day.pillCode} />
              <Link className="page-masthead-back" href={`/tracks/${day.track}/`}>
                &lt;- {track.numLabel}
              </Link>
            </div>
            <div className="hero-masthead-actions">
              <GitHubIconButton />
              <CommandPaletteTrigger label="Jump" />
            </div>
          </div>

          <nav className="pill-nav" aria-label="Jump to section">
            {day.outline.map((item) => (
              <a key={item.href} href={item.href}>
                {item.pillLabel}
              </a>
            ))}
          </nav>

          <section className="lesson-header-card">
            <div className="meta-row">
              {day.metaChips.map((chip) => (
                <span
                  key={chip.label}
                  className={`meta-chip${chip.tone ? ` ${chip.tone}` : ""}`}
                >
                  {chip.label}
                </span>
              ))}
            </div>
            <h1>
              <InlineText parts={day.heroHeading} />
            </h1>
          </section>

          <div className="wavy-divider">{day.dividerLabel}</div>

          {children}

          <section id="practice" className="note-section">
            <h2>
              <span className="sec-num">{day.quizSectionNum}</span>
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              {day.quizTitle}
            </h2>

            <QuizStepper key={day.slug} slug={day.slug} questions={day.quizQuestions} />

            <h3>Today&apos;s To-Do Checklist</h3>
            <LessonChecklist items={day.checklistItems} />

            <SleekDrawer title="Quick Revision Summary" pill="RECAP">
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

          <nav className="lesson-pager" aria-label="Lesson navigation">
            {day.pagerPrev ? (
              <Link className="pager-card" href={day.pagerPrev.href}>
                <span className="pager-dir" aria-hidden="true">&lt;-</span>
                <span className="pager-title">{day.pagerPrev.title}</span>
              </Link>
            ) : (
              <div className="pager-card disabled">
                <span className="pager-dir" aria-hidden="true">&lt;-</span>
                <span className="pager-title">{track.numLabel}</span>
              </div>
            )}

            <Link
              className="pager-card center"
              href={`/tracks/${day.track}/`}
              aria-label="Track Roadmap"
              title="Track Roadmap"
            >
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </Link>

            {day.pagerNext ? (
              <Link className="pager-card right" href={day.pagerNext.href}>
                <span className="pager-dir" aria-hidden="true">-&gt;</span>
                <span className="pager-title">{day.pagerNext.title}</span>
              </Link>
            ) : (
              <div className="pager-card right disabled">
                <span className="pager-dir" aria-hidden="true">-&gt;</span>
                <span className="pager-title">Soon</span>
              </div>
            )}
          </nav>

          <footer className="footer">
            <span>
              <Link href="/">&lt;- Study Hub</Link> · {track.numLabel} · {track.moduleTitle}
            </span>
          </footer>
        </main>
      </div>
    </CommandPaletteProvider>
  );
}
