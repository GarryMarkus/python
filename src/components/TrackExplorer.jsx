import { assetUrl, getImageDimensions } from "@/lib/assets";
import { TRACKS } from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";

export function HomeInteractiveHub() {
  const liveCount = TRACKS.filter((t) => t.roadmapTag === "LIVE").length;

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
          {liveCount}/{TRACKS.length} LIVE
        </span>
      </div>

      <section className="roadmap-grid" aria-label="Learning Tracks">
        {TRACKS.map((track) => {
          const dims = getImageDimensions(track.coverSrc);
          const isLive = track.roadmapTag === "LIVE";
          return (
            <Link
              key={track.id}
              className={`roadmap-card${isLive ? " is-live" : " is-muted"}`}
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
                  <span className="roadmap-num">{track.numLabel}</span>
                  <h3 className="roadmap-title">
                    {track.roadmapTitle.replace(/^\d+\s*·\s*/, "")}
                  </h3>
                </div>
                <span className={`tag${isLive ? " live" : ""}`}>
                  {isLive ? <span className="status-dot" aria-hidden="true" /> : null}
                  {track.roadmapTag}
                </span>
              </div>
            </Link>
          );
        })}
      </section>
    </>
  );
}
