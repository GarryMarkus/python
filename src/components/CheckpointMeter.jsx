"use client";

import { useChecklist } from "@/lib/progress";

export function SidebarCheckpoint({ ids }) {
  const doneCount = useChecklist(ids).size;

  return (
    <div className="side-progress-box">
      <div className="side-progress-title">
        <span>Today&apos;s Tasks</span>
        <span data-cp-count>
          {doneCount} / {ids.length} done
        </span>
      </div>
      <div className="checkpoint-bars">
        {ids.map((id, idx) => (
          <span
            key={id}
            className={`cp-bar${idx < doneCount ? " done" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
