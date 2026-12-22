import { assetUrl, getImageDimensions } from "@/lib/assets";
import { TRACKS } from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";

export function HomeInteractiveHub() {
  const activeCount = TRACKS.filter((t) => t.roadmapTag === "ACTIVE").length;

  return (
    <>
      <div id="tracks" className="section-head">
        <h2>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span>Tracks</span>
        </h2>
        <span className="section-count-pill">
          {activeCount}/{TRACKS.length} ACTIVE
        </span>
      </div>

      <section className="roadmap-grid" aria-label="Learning Tracks">
        {TRACKS.map((track) => {
          const dims = getImageDimensions(track.coverSrc);
          const isActive = track.roadmapTag === "ACTIVE";
          return (
            <Link
              key={track.id}
              className={`roadmap-card${isActive ? " is-live" : " is-muted"}`}
              href={`/tracks/${track.id}/`}
              data-roadmap-track={track.id}
              title={track.roadmapSub}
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
                <div className="roadmap-foot-copy">
                  <span className="roadmap-num">
                    {track.numLabel}
                    {isActive && track.moduleMeta
                      ? ` · ${track.moduleMeta.replace(" OPEN", "")}`
                      : ""}
                  </span>
                  <h3 className="roadmap-title">
                    {track.roadmapTitle.replace(/^\d+\s*·\s*/, "")}
                  </h3>
                </div>
                <div className="roadmap-foot-meta">
                  <span className={`tag${isActive ? " live" : ""}`}>
                    {track.roadmapTag}
                  </span>
                  <svg className="ico roadmap-arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </div>
              </div>
            </Link>
          );
        })}
      </section>
    </>
  );
}
