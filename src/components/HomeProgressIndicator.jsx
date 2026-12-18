"use client";

import { useEffect, useState } from "react";
import { DAYS } from "@/data/curriculum";
import { CHECKPOINT_EVENT } from "@/components/CheckpointMeter";

function getOverallProgress() {
  const allIds = DAYS.flatMap((day) => day.checklistIds);
  const completedLessons =
    typeof window === "undefined"
      ? 0
      : DAYS.filter(
          (day) =>
            day.checklistIds.length > 0 &&
            day.checklistIds.every(
              (id) => localStorage.getItem(`studyhub-check-${id}`) === "true"
            )
        ).length;
  const doneTasks =
    typeof window === "undefined"
      ? 0
      : allIds.filter(
          (id) => localStorage.getItem(`studyhub-check-${id}`) === "true"
        ).length;

  return {
    doneTasks,
    totalTasks: allIds.length,
    completedLessons,
    totalLessons: DAYS.length,
  };
}

export function HomeProgressIndicator() {
  const totalTasks = DAYS.reduce((sum, day) => sum + day.checklistIds.length, 0);
  const [progress, setProgress] = useState({
    doneTasks: 0,
    totalTasks,
    completedLessons: 0,
    totalLessons: DAYS.length,
  });

  useEffect(() => {
    const sync = () => setProgress(getOverallProgress());
    sync();
    window.addEventListener(CHECKPOINT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHECKPOINT_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const pct =
    progress.totalTasks > 0
      ? Math.round((progress.doneTasks / progress.totalTasks) * 100)
      : 0;

  return (
    <div className="dash-progress" aria-label="Overall study progress">
      <div className="dash-progress-meta">
        <span className="dash-progress-label">PROGRESS</span>
        <span className="dash-progress-count">
          {progress.doneTasks} / {progress.totalTasks} tasks ({pct}%)
        </span>
      </div>
      <div
        className="dash-progress-track"
        role="progressbar"
        aria-valuenow={progress.doneTasks}
        aria-valuemin={0}
        aria-valuemax={progress.totalTasks}
      >
        <span className="dash-progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
