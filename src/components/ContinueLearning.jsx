"use client";

import { useChecklist } from "@/lib/progress";
import { resumeDay } from "@/lib/resume";
import { SiteLink as Link } from "@/components/SiteLink";

export function ContinueLearning({ days }) {
  const checked = useChecklist(days.flatMap((day) => day.checklistIds));
  const day = resumeDay(days, checked);

  return day ? (
    <Link className="btn-primary-dark" href={`/days/${day.slug}/`}>
      <span>Continue Learning</span>
      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </svg>
    </Link>
  ) : null;
}
