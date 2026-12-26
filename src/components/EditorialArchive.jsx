"use client";

import { useState } from "react";
import { useChecklist } from "@/lib/progress";
import { GITHUB_REPO_URL } from "@/data/site";
import { SiteLink as Link } from "@/components/SiteLink";

function ChapterList({ items, checked }) {
  return (
    <ol className="book-toc-list">
      {items.map((day) => {
        const doneCount = day.checklistIds.filter((id) => checked.has(id)).length;
        const totalCount = day.checklistIds.length;
        const isComplete = doneCount === totalCount && totalCount > 0;
        const isStarted = doneCount > 0 && !isComplete;
        const shortNum = String(day.dayNumber).padStart(2, "0");

        return (
          <li key={day.slug} className="book-toc-row">
            <span className="book-toc-index" aria-hidden="true">
              {day.track === "dsa" ? `D${shortNum}` : shortNum}
            </span>

            <div className="book-toc-body">
              <h4 className="book-toc-title">
                <Link className="card-link" href={`/days/${day.slug}/`}>
                  {day.hubTitle}
                </Link>
              </h4>
              <p className="book-toc-summary">{day.hubSummary}</p>
            </div>

            <div className="book-toc-meta">
              <span className="book-toc-stats">
                {isComplete ? (
                  <span className="book-status done">Completed</span>
                ) : isStarted ? (
                  <span className="book-status active">
                    {doneCount}/{totalCount} done
                  </span>
                ) : (
                  <span>
                    {day.quizCount} Qs · {totalCount} checks
                  </span>
                )}
              </span>

              <a
                className="book-toc-pdf"
                href={day.pdfHref}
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
    </ol>
  );
}

export function EditorialArchive({ days }) {
  const [filter, setFilter] = useState("all");
  const allIds = days.flatMap((day) => day.checklistIds);
  const checked = useChecklist(allIds);

  const pythonDays = days.filter((d) => d.track === "python");
  const dsaDays = days.filter((d) => d.track === "dsa");

  const tabs = [
    { id: "all", label: "All Chapters", count: days.length },
    { id: "python", label: "Python", count: pythonDays.length },
    { id: "dsa", label: "DSA", count: dsaDays.length },
  ];

  const groups =
    filter === "python"
      ? [{ id: "python", numeral: "Part I", title: "Python Foundations", items: pythonDays }]
      : filter === "dsa"
        ? [{ id: "dsa", numeral: "Part II", title: "Data Structures & Algorithms", items: dsaDays }]
        : [
            { id: "python", numeral: "Part I", title: "Python Foundations", items: pythonDays },
            { id: "dsa", numeral: "Part II", title: "Data Structures & Algorithms", items: dsaDays },
          ];

  return (
    <div className="book-toc-layout">
      <div className="book-toc-main">
        <div className="book-filter-bar" role="group" aria-label="Filter chapters by track">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="book-filter-link"
              aria-pressed={filter === tab.id}
              onClick={() => setFilter(tab.id)}
            >
              <span>{tab.label}</span>
              <span className="book-filter-count">({tab.count})</span>
            </button>
          ))}
        </div>

        <div className="book-toc-groups">
          {groups.map((group) => (
            <div key={group.id} className="book-toc-group">
              <div className="book-toc-group-head">
                <span className="book-part-label">{group.numeral}</span>
                <h3>{group.title}</h3>
              </div>
              <ChapterList items={group.items} checked={checked} />
            </div>
          ))}
        </div>
      </div>

      <aside className="book-marginalia" aria-label="Companion editions and notes">
        <div className="book-margin-note">
          <p className="book-kicker-plain">Printable Editions</p>
          <h4>Chapter Index</h4>
          <p>
            Every published chapter ships with matching color and grayscale
            printable PDF booklets.
          </p>
          <Link className="book-text-link" href="/booklets/">
            <span>Browse {days.length} booklets</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="book-margin-note">
          <p className="book-kicker-plain">Companion Code</p>
          <h4>Practice Scripts</h4>
          <p>
            Runnable Python scripts and verification checks paired directly with
            each lesson.
          </p>
          <a
            className="book-text-link"
            href={`${GITHUB_REPO_URL}/tree/main/projects`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Open repository</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="book-margin-note">
          <p className="book-kicker-plain">Reading Method</p>
          <h4>One chapter at a time</h4>
          <p>
            Read the diagrams first, run the paired script locally, then tick
            off each checkpoint to save your place.
          </p>
        </div>
      </aside>
    </div>
  );
}
