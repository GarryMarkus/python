import { assetUrl, getImageDimensions } from "@/lib/assets";
import { TRACKS } from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";

export function HomeInteractiveHub() {
  return (
    <>
      <div id="tracks" className="section-head">
        <h2>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span>Learning tracks</span>
        </h2>
        <span>OPEN TRACK ROADMAP</span>
      </div>

      <section className="roadmap-grid" aria-label="Learning Tracks">
        {TRACKS.map((track) => {
          const dims = getImageDimensions(track.coverSrc);
          return (
            <Link
              key={track.id}
              className="roadmap-card"
              href={`/tracks/${track.id}/`}
              data-roadmap-track={track.id}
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
                <span
                  className={`tag${track.roadmapTag === "LIVE" ? " live" : ""}`}
                >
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
