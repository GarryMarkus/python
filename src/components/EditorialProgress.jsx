"use client";

import { useChecklist } from "@/lib/progress";
import { resumeDay } from "@/lib/resume";
import { SiteLink as Link } from "@/components/SiteLink";

export function EditorialContinueButton({
  days,
  label = "Continue Learning",
  className = "sub-btn-primary is-lg",
  showArrow = true,
}) {
  const checked = useChecklist(days.flatMap((day) => day.checklistIds));
  const day = resumeDay(days, checked);

  if (!day) return null;

  return (
    <Link className={className} href={`/days/${day.slug}/`}>
      <span>{label}</span>
      {showArrow ? (
        <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      ) : null}
    </Link>
  );
}
