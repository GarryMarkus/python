"use client";

import { useChecklist } from "@/lib/progress";
import { resumeDay } from "@/lib/resume";
import { SiteLink as Link } from "@/components/SiteLink";

export function EditorialReadingDesk({ days }) {
  const allIds = days.flatMap((day) => day.checklistIds);
  const checked = useChecklist(allIds);
  const totalChecks = allIds.length;
  const doneChecks = checked.size;
  const percent = totalChecks ? Math.round((doneChecks / totalChecks) * 100) : 0;
  const nextDay = resumeDay(days, checked);

  return (
    <div className="book-desk">
      <div className="book-desk-top">
        <span className="book-kicker-plain">Reading Desk</span>
        <span className="book-desk-stat">
          {doneChecks} / {totalChecks} checks
        </span>
      </div>

      <p className="book-desk-reading">{percent}%</p>

      <div
        className="book-desk-rule"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Overall checklist progress"
      >
        <div
          className="book-desk-rule-fill"
          style={{ inlineSize: `${percent}%` }}
        />
      </div>

      <div className="book-desk-bottom">
        <span className="book-desk-pct">Checkpoints completed</span>
        {nextDay ? (
          <Link className="book-text-link" href={`/days/${nextDay.slug}/`}>
            <span>Resume {nextDay.dayCode}</span>
            <span aria-hidden="true">→</span>
          </Link>
        ) : null}
      </div>
    </div>
  );
}
