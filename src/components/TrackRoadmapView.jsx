"use client";

import { resumeDay } from "@/lib/resume";
import { useChecklist } from "@/lib/progress";
import { EDITORIAL_PLATES } from "@/data/plates";
import { assetUrl } from "@/lib/assets";
import { SiteLink as Link } from "@/components/SiteLink";

export function TrackRoadmapView({ track, days, tracks }) {
  const allIds = days.flatMap((day) => day.checklistIds);
  const checked = useChecklist(allIds);
  const plate = EDITORIAL_PLATES[track.id];
  const nextDay = resumeDay(days, checked);
  const isLive = days.length > 0;
  const doneTotal = checked.size;
  const pct = allIds.length ? Math.round((doneTotal / allIds.length) * 100) : 0;

  return (
    <>
      <section className="track-spread" aria-label="Track overview">
        {plate ? (
          <div className="book-plate-frame is-interactive">
            <img
              className="book-plate-img"
              src={assetUrl(plate.src)}
              alt={plate.alt}
              width={1200}
              height={800}
            />
          </div>
        ) : null}

        <div className="track-summary-col">
          {isLive ? (
            <div className="book-desk">
              <div className="book-desk-top">
                <span className="book-kicker-plain">Track Progress</span>
                <span className="book-desk-stat">
                  {doneTotal} / {allIds.length} checks
                </span>
              </div>

              <p className="book-desk-reading">{pct}%</p>

              <div
                className="book-desk-rule"
                role="progressbar"
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Track checklist progress"
              >
                <div
                  className="book-desk-rule-fill"
                  style={{ inlineSize: `${pct}%` }}
                />
              </div>

              <div className="book-desk-bottom">
                <span className="book-desk-pct">
                  {days.length} {track.id === "python" ? "days" : "modules"} published
                </span>
                {nextDay ? (
                  <Link className="book-text-link" href={`/days/${nextDay.slug}/`}>
                    <span>Resume {nextDay.dayCode}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="book-desk">
              <span className="book-kicker-plain">Upcoming Edition</span>
              <p className="book-desk-reading">{track.milestones.length}</p>
              <span className="book-desk-pct">Planned phases in this volume</span>
            </div>
          )}

          <div>
            <p className="book-kicker-plain" style={{ marginBlockEnd: "0.45rem" }}>
              Switch Part
            </p>
            <nav className="book-filter-bar" style={{ marginBlockEnd: 0 }} aria-label="Switch learning track">
              {tracks.map((item) => (
                <Link
                  key={item.id}
                  href={`/tracks/${item.id}/`}
                  className="book-filter-link"
                  aria-current={item.id === track.id ? "page" : undefined}
                >
                  {item.filterTabLabel}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className="track-syllabus-section" id="roadmap" aria-label="Chapter sequence">
        <div className="book-toc-group-head">
          <span className="book-part-label">Syllabus</span>
          <h2>
            {isLive
              ? `${days.length} Published ${track.id === "python" ? "Days" : "Modules"}`
              : `${track.milestones.length} Planned Phases`}
          </h2>
        </div>

        <ol className="book-toc-list">
          {days.map((day) => {
            const total = day.checklistIds.length;
            const done = day.checklistIds.filter((id) => checked.has(id)).length;
            const isCompleted = total > 0 && done >= total;
            const isStarted = done > 0 && !isCompleted;
            const num = String(day.dayNumber).padStart(2, "0");

            return (
              <li key={day.slug} className="book-toc-row">
                <span className="book-toc-index" aria-hidden="true">
                  {track.id === "dsa" ? `D${num}` : num}
                </span>

                <div className="book-toc-body">
                  <h3 className="book-toc-title">
                    <Link className="card-link" href={`/days/${day.slug}/`}>
                      {day.hubTitle}
                    </Link>
                  </h3>
                  <p className="book-toc-summary">{day.hubSummary}</p>
                  <p className="track-step-topics">{day.topics.join(" · ")}</p>
                </div>

                <div className="book-toc-meta">
                  <span>
                    {isCompleted ? (
                      <span className="book-status done">Completed</span>
                    ) : isStarted ? (
                      <span className="book-status active">
                        {done}/{total} done
                      </span>
                    ) : (
                      <span>
                        {day.quizCount} Qs · {total} checks
                      </span>
                    )}
                  </span>

                  <a
                    className="book-toc-pdf"
                    href={assetUrl(day.pdfHref)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open printable PDF for ${day.hubTitle}`}
                  >
                    PDF
                  </a>
                </div>
              </li>
            );
          })}

          {track.milestones.map((milestone, index) => {
            const stepLabel = isLive
              ? String(days.length + index + 1).padStart(2, "0")
              : `P${index + 1}`;

            return (
              <li key={milestone.stepCode} className="book-toc-row is-upcoming">
                <span className="book-toc-index" aria-hidden="true">
                  {stepLabel}
                </span>

                <div className="book-toc-body">
                  <h3 className="book-toc-title">{milestone.title}</h3>
                  <p className="book-toc-summary">{milestone.summary}</p>
                  <p className="track-step-topics">{milestone.topics.join(" · ")}</p>
                </div>

                <div className="book-toc-meta">
                  <span>Upcoming</span>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
