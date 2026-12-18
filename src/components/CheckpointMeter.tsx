"use client";

import { useEffect, useState } from "react";
import { LATEST_DAY, SCOPE_CHECKLISTS, type DayMeta } from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";

export const CHECKPOINT_EVENT = "studyhub-checkpoint-change";

function countDone(ids: string[]): number {
  if (typeof window === "undefined") return 0;
  return ids.filter(
    (id) => localStorage.getItem(`studyhub-check-${id}`) === "true"
  ).length;
}

export function SidebarCheckpoint({ scopeKey }: { scopeKey: DayMeta["scopeKey"] }) {
  const ids = SCOPE_CHECKLISTS[scopeKey];
  const [doneCount, setDoneCount] = useState(0);

  useEffect(() => {
    const sync = () => setDoneCount(countDone(ids));
    sync();
    window.addEventListener(CHECKPOINT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHECKPOINT_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [ids]);

  return (
    <div className="side-progress-box" data-cp-scope={scopeKey}>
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

export function HomeLatestCheckpoint() {
  const ids = LATEST_DAY.checklistIds;
  const [doneCount, setDoneCount] = useState(0);

  useEffect(() => {
    const sync = () => setDoneCount(countDone(ids));
    sync();
    window.addEventListener(CHECKPOINT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHECKPOINT_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [ids]);

  const latestHref = `/days/${LATEST_DAY.slug}/`;

  return (
    <article className="checkpoint-widget" data-cp-scope={LATEST_DAY.scopeKey}>
      <div className="cp-head-row">
        <span className="cp-latest-badge">
          {LATEST_DAY.dayCode} · CHECKPOINT
        </span>
        <span className="cp-count-text" data-cp-count>
          {doneCount} / {ids.length} done
        </span>
      </div>
      <Link className="cp-latest-title" href={latestHref}>
        {LATEST_DAY.latestTitle || LATEST_DAY.hubTitle}
      </Link>
      <div className="checkpoint-bars">
        {ids.map((id, idx) => (
          <span
            key={id}
            className={`cp-bar${idx < doneCount ? " done" : ""}`}
          />
        ))}
      </div>
      <div className="cp-actions-row">
        <Link className="cp-link" href={latestHref}>
          Continue learning -&gt;
        </Link>
        <Link className="cp-link secondary" href={`${latestHref}#practice`}>
          Checklist
        </Link>
      </div>
    </article>
  );
}

export function HeroCheckpointCell() {
  const ids = LATEST_DAY.checklistIds;
  const [doneCount, setDoneCount] = useState(0);

  useEffect(() => {
    const sync = () => setDoneCount(countDone(ids));
    sync();
    window.addEventListener(CHECKPOINT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHECKPOINT_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [ids]);

  const latestHref = `/days/${LATEST_DAY.slug}/`;

  return (
    <div className="spec-cp-cell" data-cp-scope={LATEST_DAY.scopeKey}>
      <div className="spec-cp-head">
        <span className="spec-cp-label">{LATEST_DAY.dayCode} CHECKPOINT</span>
        <span className="spec-cp-count" data-cp-count>
          {doneCount}/{ids.length}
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
      <Link className="spec-cp-link" href={`${latestHref}#practice`}>
        Open checklist -&gt;
      </Link>
    </div>
  );
}
