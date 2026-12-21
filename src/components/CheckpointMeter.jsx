"use client";

import { useChecklist } from "@/lib/progress";

export function SidebarCheckpoint({ ids }) {
  const doneCount = useChecklist(ids).size;

  return (
    <a
      className="side-progress-strip"
      href="#practice"
      title={`Checklist: ${doneCount} of ${ids.length} completed`}
      aria-label={`Checklist progress: ${doneCount} of ${ids.length} completed`}
    >
      <div className="side-progress-bars">
        {ids.map((id, idx) => (
          <span
            key={id}
            className={`cp-seg${idx < doneCount ? " done" : ""}`}
          />
        ))}
      </div>
      <span className="side-progress-count" data-cp-count>
        {doneCount}/{ids.length}
      </span>
    </a>
  );
}
