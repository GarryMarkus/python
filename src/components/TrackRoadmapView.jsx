"use client";

import { resumeDay } from "@/lib/resume";
import { useChecklist } from "@/lib/progress";
import { assetUrl, getImageDimensions } from "@/lib/assets";
import { SiteLink as Link } from "@/components/SiteLink";

export function TrackRoadmapView({ track, days, tracks }) {
  const allIds = days.flatMap((day) => day.checklistIds);
  const checked = useChecklist(allIds);
  const coverDims = getImageDimensions(track.coverSrc);
  const firstDay = days[0];
  const nextDay = resumeDay(days, checked);
  const isLive = days.length > 0;
  const doneTotal = checked.size;
  const pct = allIds.length ? Math.round((doneTotal / allIds.length) * 100) : 0;

  return (
    <>
      <nav className="track-switcher" aria-label="Switch learning track">
        {tracks.map((item) => (
          <Link
            key={item.id}
            href={`/tracks/${item.id}/`}
            className={`filter-tab${item.id === track.id ? " active" : ""}`}
            aria-current={item.id === track.id ? "page" : undefined}
          >
            {item.filterTabLabel}
          </Link>
        ))}
      </nav>

      <section className="track-hero-card">
        <div className="track-hero-copy">
          <div className="meta-row">
            <span className={`meta-chip${isLive ? " blue" : ""}`}>
              {track.numLabel}
            </span>
            <span className={`tag${isLive ? " live" : ""}`}>
              {track.roadmapTag}
            </span>
          </div>

          <h1>{track.moduleTitle}</h1>

          {isLive && (
            <div className="track-overall-progress" aria-label={`Overall progress: ${doneTotal} of ${allIds.length} tasks`}>
              <div className="track-overall-bar">
                <span style={{ width: `${pct}%` }} />
              </div>
              <span className="track-overall-count">
                {doneTotal}/{allIds.length}
              </span>
            </div>
          )}

          <div className="track-hero-actions">
            {nextDay ? (
              <>
                <Link
                  className="btn-primary-dark"
                  href={`/days/${nextDay.slug}/`}
                >
                  <span>
                    Continue {nextDay.dayCode.startsWith("DAY ") ? nextDay.dayCode.replace("DAY ", "D") : nextDay.dayCode}
                  </span>
                  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </Link>
                {firstDay && firstDay !== nextDay && (
                  <Link
                    className="btn-secondary"
                    href={`/days/${firstDay.slug}/`}
                  >
                    <span>
                      {firstDay.dayCode.startsWith("DAY ") ? firstDay.dayCode.replace("DAY ", "D") : firstDay.dayCode}
                    </span>
                  </Link>
                )}
              </>
            ) : (
              <Link className="btn-primary-dark" href="/tracks/python/">
                <span>Track 01</span>
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
            )}
          </div>
        </div>

        <div className="track-hero-media">
          <div className="roadmap-cover">
            <img
              src={assetUrl(track.coverSrc)}
              alt={track.coverAlt}
              width={coverDims?.width}
              height={coverDims?.height}
            />
          </div>
        </div>
      </section>

      <div id="roadmap" className="section-head" style={{ marginTop: "1.75rem" }}>
        <h2>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span>Roadmap</span>
        </h2>
        <span className="section-count-pill">
          {isLive
            ? `${days.length} ${track.id === "python" ? "DAYS" : "MODULES"}`
            : `${track.milestones.length} PLANNED`}
        </span>
      </div>

      <ol className="roadmap-timeline">
        {days.map((day) => {
          const total = day.checklistIds.length;
          const done = day.checklistIds.filter((id) => checked.has(id)).length;
          const isCompleted = total > 0 && done >= total;

          return (
            <li key={day.slug} className="roadmap-step">
              <div
                className={`roadmap-node${isCompleted ? " complete" : " live"}`}
                aria-hidden="true"
              >
                {String(day.dayNumber).padStart(2, "0")}
              </div>

              <Link
                className="roadmap-step-card"
                href={`/days/${day.slug}/`}
                title={day.hubSummary}
              >
                <div className="roadmap-step-top">
                  <div className="roadmap-step-badges">
                    <span className="lesson-day-code">{day.dayCode}</span>
                    <span className="roadmap-mini-progress" aria-label={`${done} of ${total} tasks done`}>
                      <span className="side-progress-bars">
                        {day.checklistIds.map((id, idx) => (
                          <span
                            key={id}
                            className={`cp-seg${idx < done ? " done" : ""}`}
                          />
                        ))}
                      </span>
                      <span className="side-progress-count">
                        {done}/{total}
                      </span>
                    </span>
                  </div>
                  <svg className="ico roadmap-step-chevron" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </div>

                <h3 className="roadmap-step-title">{day.hubTitle}</h3>

                <div className="roadmap-topic-list">
                  {day.topics.map((topic) => (
                    <span key={topic} className="roadmap-topic-chip">
                      {topic}
                    </span>
                  ))}
                </div>
              </Link>
            </li>
          );
        })}

        {track.milestones.map((milestone, index) => {
          const stepLabel = isLive
            ? String(days.length + index + 1).padStart(2, "0")
            : `P${index + 1}`;

          return (
            <li key={milestone.stepCode} className="roadmap-step">
              <div className="roadmap-node" aria-hidden="true">
                {stepLabel}
              </div>

              <div className="roadmap-step-card upcoming" title={milestone.summary}>
                <div className="roadmap-step-top">
                  <span className="lesson-day-code">{milestone.stepCode}</span>
                  <span className="roadmap-upcoming-label">Soon</span>
                </div>

                <h3 className="roadmap-step-title">{milestone.title}</h3>

                <div className="roadmap-topic-list">
                  {milestone.topics.map((topic) => (
                    <span key={topic} className="roadmap-topic-chip">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
