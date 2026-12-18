"use client";

import { useEffect, useState } from "react";
import { assetUrl, getImageDimensions } from "@/lib/assets";
import {
  TRACKS,
  type DayMeta,
  type TrackMeta,
} from "@/data/curriculum";
import { CHECKPOINT_EVENT } from "@/components/CheckpointMeter";
import { SiteLink as Link } from "@/components/SiteLink";

function getProgressMap(days: DayMeta[]): Record<string, number> {
  const map: Record<string, number> = {};
  if (typeof window === "undefined") return map;
  for (const day of days) {
    map[day.slug] = day.checklistIds.filter(
      (id) => localStorage.getItem(`studyhub-check-${id}`) === "true"
    ).length;
  }
  return map;
}

export function TrackRoadmapView({
  track,
  days,
}: {
  track: TrackMeta;
  days: DayMeta[];
}) {
  const [doneBySlug, setDoneBySlug] = useState<Record<string, number>>({});

  useEffect(() => {
    if (days.length === 0) return;
    const sync = () => setDoneBySlug(getProgressMap(days));
    sync();
    window.addEventListener(CHECKPOINT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHECKPOINT_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [days]);

  const coverDims = getImageDimensions(track.coverSrc);
  const firstDay = days[0];
  const latestDay = days[days.length - 1];
  const isLive = days.length > 0;

  return (
    <>
      <div className="track-subnav">
        <Link className="track-back-link" href="/#tracks">
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5m6 6-6-6 6-6" />
          </svg>
          <span>All Learning Tracks</span>
        </Link>

        <nav className="track-switcher" aria-label="Switch learning track">
          {TRACKS.map((item) => (
            <Link
              key={item.id}
              href={`/tracks/${item.id}/`}
              className={`filter-tab${item.id === track.id ? " active" : ""}`}
              aria-current={item.id === track.id ? "page" : undefined}
            >
              {item.filterTabLabel}
            </Link>
          ))}
        </nav>
      </div>

      <section className="track-hero-card">
        <div className="track-hero-copy">
          <div className="meta-row">
            <span className={`meta-chip${isLive ? " blue" : ""}`}>
              {track.numLabel}
            </span>
            <span className="meta-chip">{track.roadmapTag}</span>
            <span className="meta-chip">{track.moduleMeta}</span>
          </div>

          <h1>{track.moduleTitle}</h1>
          <p className="track-hero-tagline">{track.tagline}</p>

          <div className="track-hero-actions">
            {latestDay ? (
              <>
                <Link
                  className="btn-primary-dark"
                  href={`/days/${latestDay.slug}/`}
                >
                  <span>
                    Continue {latestDay.dayCode.replace("DAY ", "Day ")}
                  </span>
                  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </Link>
                {days.length > 1 && firstDay && (
                  <Link
                    className="btn-secondary"
                    href={`/days/${firstDay.slug}/`}
                  >
                    <span>Start from Day 01</span>
                  </Link>
                )}
              </>
            ) : (
              <Link className="btn-primary-dark" href="/tracks/python/">
                <span>Explore Live Track 01</span>
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
            )}
          </div>
        </div>

        <div className="track-hero-media">
          <div className="roadmap-cover">
            <img
              src={assetUrl(track.coverSrc)}
              alt={track.coverAlt}
              width={coverDims?.width}
              height={coverDims?.height}
            />
          </div>
        </div>
      </section>

      <div id="roadmap" className="section-head" style={{ marginTop: "2rem" }}>
        <h2>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span>Step-by-step roadmap</span>
        </h2>
        <span>
          {isLive
            ? `${days.length} LESSONS LIVE · PICK ANY STEP`
            : `${track.milestones.length} PHASES PLANNED`}
        </span>
      </div>

      <ol className="roadmap-timeline">
        {days.map((day) => {
          const total = day.checklistIds.length;
          const done = doneBySlug[day.slug] ?? 0;
          const isCompleted = total > 0 && done >= total;
          const topicLabels = day.outline
            .slice(0, 4)
            .map((o) => o.pillLabel.replace(/^\d+\s+/, ""));

          return (
            <li key={day.slug} className="roadmap-step">
              <div
                className={`roadmap-node${isCompleted ? " complete" : " live"}`}
                aria-hidden="true"
              >
                {String(day.dayNumber).padStart(2, "0")}
              </div>

              <Link className="roadmap-step-card" href={`/days/${day.slug}/`}>
                <div className="roadmap-step-top">
                  <div className="roadmap-step-badges">
                    <span className="lesson-day-code">{day.dayCode}</span>
                    <span
                      className={`roadmap-progress-pill${
                        isCompleted ? " complete" : ""
                      }`}
                    >
                      {done} / {total} tasks
                    </span>
                  </div>
                  <span className="lesson-row-action">Open Lesson -&gt;</span>
                </div>

                <h3 className="roadmap-step-title">{day.hubTitle}</h3>
                <p className="roadmap-step-summary">{day.hubSummary}</p>

                <div className="roadmap-topic-list">
                  {topicLabels.map((topic) => (
                    <span key={topic} className="roadmap-topic-chip">
                      {topic}
                    </span>
                  ))}
                </div>
              </Link>
            </li>
          );
        })}

        {track.milestones.map((milestone, index) => {
          const stepLabel = isLive
            ? String(days.length + index + 1).padStart(2, "0")
            : `P${index + 1}`;

          return (
            <li key={milestone.stepCode} className="roadmap-step">
              <div className="roadmap-node" aria-hidden="true">
                {stepLabel}
              </div>

              <div className="roadmap-step-card upcoming">
                <div className="roadmap-step-top">
                  <div className="roadmap-step-badges">
                    <span className="lesson-day-code">
                      {milestone.stepCode}
                    </span>
                  </div>
                  <span className="roadmap-upcoming-label">Upcoming</span>
                </div>

                <h3 className="roadmap-step-title">{milestone.title}</h3>
                <p className="roadmap-step-summary">{milestone.summary}</p>

                <div className="roadmap-topic-list">
                  {milestone.topics.map((topic) => (
                    <span key={topic} className="roadmap-topic-chip">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
