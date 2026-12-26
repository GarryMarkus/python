"use client";

import { useState } from "react";
import { useChecklist } from "@/lib/progress";
import { resumeDay } from "@/lib/resume";
import { GITHUB_REPO_URL } from "@/data/site";
import { SiteLink as Link } from "@/components/SiteLink";

export function EditorialArchive({ days }) {
  const [filter, setFilter] = useState("all");
  const allIds = days.flatMap((day) => day.checklistIds);
  const checked = useChecklist(allIds);

  const pythonDays = days.filter((d) => d.track === "python");
  const dsaDays = days.filter((d) => d.track === "dsa");

  const visibleDays =
    filter === "python"
      ? [...pythonDays].reverse()
      : filter === "dsa"
        ? [...dsaDays].reverse()
        : [...days].reverse();

  const totalChecks = allIds.length;
  const doneChecks = checked.size;
  const percent = totalChecks ? Math.round((doneChecks / totalChecks) * 100) : 0;
  const nextDay = resumeDay(days, checked);

  const tabs = [
    { id: "all", label: "All Notes", count: days.length },
    { id: "python", label: "Python", count: pythonDays.length },
    { id: "dsa", label: "DSA", count: dsaDays.length },
  ];

  return (
    <div className="sub-archive-layout">
      <div className="sub-archive-main">
        <div className="sub-tabs" role="group" aria-label="Filter notes by track">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="sub-tab"
              aria-pressed={filter === tab.id}
              onClick={() => setFilter(tab.id)}
            >
              <span>{tab.label}</span>
              <span className="sub-tab-count">{tab.count}</span>
            </button>
          ))}
        </div>

        <div className="sub-feed-list">
          {visibleDays.map((day) => {
            const doneCount = day.checklistIds.filter((id) => checked.has(id)).length;
            const totalCount = day.checklistIds.length;
            const isComplete = doneCount === totalCount && totalCount > 0;
            const isStarted = doneCount > 0 && !isComplete;
            const trackLabel = day.track === "dsa" ? "DSA" : "Python";

            return (
              <article key={day.slug} className="sub-post-row">
                <div className="sub-post-kicker-row">
                  <span className="sub-post-kicker">
                    <span className="sub-post-track-tag">{trackLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{day.dayCode}</span>
                  </span>

                  {isComplete ? (
                    <span className="sub-status-chip">
                      <span className="sub-status-dot" aria-hidden="true" />
                      <span>Completed</span>
                    </span>
                  ) : isStarted ? (
                    <span className="sub-status-chip is-progress">
                      <span className="sub-status-dot" aria-hidden="true" />
                      <span>
                        {doneCount}/{totalCount} done
                      </span>
                    </span>
                  ) : null}
                </div>

                <h3 className="sub-post-title">
                  <Link className="card-link" href={`/days/${day.slug}/`}>
                    {day.hubTitle}
                  </Link>
                </h3>

                <p className="sub-post-summary">{day.hubSummary}</p>

                <footer className="sub-post-footer">
                  <span className="sub-post-stats">
                    <span>{day.quizCount} quiz Qs</span>
                    <span aria-hidden="true">·</span>
                    <span>{totalCount} checks</span>
                  </span>

                  <a
                    className="sub-pdf-link"
                    href={day.pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open printable PDF for ${day.hubTitle}`}
                  >
                    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6M12 18v-6m-3 3 3 3 3-3" />
                    </svg>
                    <span>PDF</span>
                  </a>
                </footer>
              </article>
            );
          })}
        </div>
      </div>

      <aside className="sub-sidebar" aria-label="Study overview and resources">
        <div className="sub-side-card">
          <p className="sub-side-label">Your Progress</p>
          <div className="sub-progress-meter">
            <div className="sub-progress-numbers">
              <strong>{percent}%</strong>
              <span>
                {doneChecks} / {totalChecks} checks
              </span>
            </div>
            <div
              className="sub-progress-track"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Overall checklist progress"
            >
              <div
                className="sub-progress-fill"
                style={{ inlineSize: `${percent}%` }}
              />
            </div>
          </div>
          {nextDay ? (
            <Link className="sub-side-link" href={`/days/${nextDay.slug}/`}>
              <span>Resume {nextDay.dayCode}</span>
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          ) : null}
        </div>

        <div className="sub-side-card">
          <p className="sub-side-label">Printable Editions</p>
          <h3 className="sub-side-title">Chapter Index</h3>
          <p className="sub-side-copy">
            Color and grayscale PDF booklets matching every published note.
          </p>
          <Link className="sub-side-link" href="/booklets/">
            <span>Browse {days.length} booklets</span>
            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </Link>
        </div>

        <div className="sub-side-card">
          <p className="sub-side-label">Quick Links</p>
          <div className="sub-side-list">
            <Link href="/tracks/python/">
              <span>Python Roadmap</span>
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </Link>
            <Link href="/tracks/dsa/">
              <span>DSA Roadmap</span>
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </Link>
            <a
              href={`${GITHUB_REPO_URL}/tree/main/projects`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Practice Scripts</span>
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
