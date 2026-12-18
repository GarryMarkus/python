"use client";

import { useState } from "react";
import { assetUrl, getImageDimensions } from "@/lib/assets";
import { DAYS, TRACKS, type TrackId } from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";
import { HomeLatestCheckpoint } from "@/components/CheckpointMeter";

export function HomeInteractiveHub() {
  const [activeTrack, setActiveTrack] = useState<"all" | TrackId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openTracks, setOpenTracks] = useState<Record<TrackId, boolean>>({
    python: true,
    dsa: false,
    systems: false,
    ai: false,
  });

  const q = searchQuery.trim().toLowerCase();

  function selectRoadmapTrack(trackId: TrackId) {
    setActiveTrack(trackId);
    setOpenTracks((prev) => ({ ...prev, [trackId]: true }));
    const target = document.getElementById("curriculum");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <section className="hub-utility-bar" aria-label="Study Workflow and Checkpoint">
        <div className="utility-flow">
          <div className="mini-label">HOW EACH DAY WORKS</div>
          <div className="flow-steps-inline">
            <div className="flow-step-chip">
              <span className="flow-step-num">01 · READ</span>
              <span className="flow-step-name">Visual Notes</span>
            </div>
            <div className="flow-step-chip">
              <span className="flow-step-num">02 · WATCH</span>
              <span className="flow-step-name">Videos &amp; Docs</span>
            </div>
            <div className="flow-step-chip">
              <span className="flow-step-num">03 · CODE</span>
              <span className="flow-step-name">Build Scripts</span>
            </div>
            <div className="flow-step-chip">
              <span className="flow-step-num">04 · VERIFY</span>
              <span className="flow-step-name">Quiz &amp; Push</span>
            </div>
          </div>
        </div>

        <HomeLatestCheckpoint />
      </section>

      <div id="tracks" className="section-head">
        <h2>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span>Learning tracks</span>
        </h2>
        <span>CLICK A TRACK TO FILTER</span>
      </div>

      <section className="roadmap-grid" aria-label="Learning Tracks">
        {TRACKS.map((track) => {
          const dims = getImageDimensions(track.coverSrc);
          return (
            <button
              key={track.id}
              className="roadmap-card"
              type="button"
              data-roadmap-track={track.id}
              onClick={() => selectRoadmapTrack(track.id)}
            >
              <div className="roadmap-cover">
                <img
                  src={assetUrl(track.coverSrc)}
                  alt={track.coverAlt}
                  width={dims?.width}
                  height={dims?.height}
                />
              </div>
              <div className="roadmap-foot">
                <div>
                  <h3 className="roadmap-title">{track.roadmapTitle}</h3>
                  <p className="roadmap-sub">{track.roadmapSub}</p>
                </div>
                <span className="tag">{track.roadmapTag}</span>
              </div>
            </button>
          );
        })}
      </section>

      <div id="curriculum" className="section-head" style={{ marginTop: "2.4rem" }}>
        <h2>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          </svg>
          <span>Course curriculum</span>
        </h2>
        <span>EXPAND ANY TRACK</span>
      </div>

      <div className="track-filter-row" role="tablist" aria-label="Filter by track">
        <button
          id="tab-all"
          className={`filter-tab${activeTrack === "all" ? " active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeTrack === "all"}
          aria-controls="curriculum-stack"
          onClick={() => setActiveTrack("all")}
        >
          All Tracks
        </button>
        {TRACKS.map((track) => (
          <button
            key={track.id}
            id={`tab-${track.id}`}
            className={`filter-tab${activeTrack === track.id ? " active" : ""}`}
            type="button"
            role="tab"
            aria-selected={activeTrack === track.id}
            aria-controls="curriculum-stack"
            onClick={() => setActiveTrack(track.id)}
          >
            {track.filterTabLabel}
          </button>
        ))}
      </div>

      <div className="search-wrap" style={{ marginBottom: "1rem" }}>
        <input
          id="day-search"
          className="search-input"
          type="search"
          placeholder="Filter days or concepts (e.g. git, venv, modulo, round, calculator)..."
          aria-label="Search curriculum"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div
        id="curriculum-stack"
        className="curriculum-stack"
        role="tabpanel"
        aria-labelledby={activeTrack === "all" ? "tab-all" : `tab-${activeTrack}`}
      >
        {TRACKS.map((track) => {
          if (activeTrack !== "all" && activeTrack !== track.id) return null;

          const trackDays = DAYS.filter((d) => d.track === track.id).filter((d) => {
            if (!q) return true;
            const searchHaystack = [
              d.dayCode,
              d.hubTitle,
              d.hubSummary,
              d.description,
              ...d.keywords,
            ]
              .join(" ")
              .toLowerCase();
            return searchHaystack.includes(q);
          });

          const showPlanned =
            track.plannedRow &&
            (!q ||
              `QUEUED ${track.plannedRow.title} ${track.plannedRow.sub} Upcoming`
                .toLowerCase()
                .includes(q));

          const hasVisibleRows = trackDays.length > 0 || Boolean(showPlanned);
          if (!hasVisibleRows) return null;

          const isExpanded = q.length > 0 ? true : openTracks[track.id];

          return (
            <details
              key={track.id}
              className="module-panel"
              data-track={track.id}
              open={isExpanded}
              onToggle={(e) => {
                const nextOpen = e.currentTarget.open;
                setOpenTracks((prev) => ({ ...prev, [track.id]: nextOpen }));
              }}
            >
              <summary>
                <span className="module-head-left">
                  <span className={`module-num${track.muted ? " muted" : ""}`}>
                    {track.numLabel}
                  </span>
                  <span className="module-title">{track.moduleTitle}</span>
                </span>
                <span className="module-meta">{track.moduleMeta}</span>
              </summary>
              <div className="module-lessons">
                {trackDays.map((day) => (
                  <Link
                    key={day.slug}
                    className="lesson-row"
                    href={`/days/${day.slug}/`}
                  >
                    <div className="lesson-row-left">
                      <span className="lesson-day-code">{day.dayCode}</span>
                      <div>
                        <div className="lesson-row-title">{day.hubTitle}</div>
                        <div className="lesson-row-sub">{day.hubSummary}</div>
                      </div>
                    </div>
                    <span className="lesson-row-action">Open -&gt;</span>
                  </Link>
                ))}

                {showPlanned && track.plannedRow && (
                  <div className="lesson-row planned">
                    <div className="lesson-row-left">
                      <span className="lesson-day-code">QUEUED</span>
                      <div>
                        <div className="lesson-row-title">{track.plannedRow.title}</div>
                        <div className="lesson-row-sub">{track.plannedRow.sub}</div>
                      </div>
                    </div>
                    <span className="lesson-row-action">Upcoming</span>
                  </div>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </>
  );
}
