import { assetUrl, getImageDimensions } from "@/lib/assets";
import { TRACKS } from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";
import { HomeLatestCheckpoint } from "@/components/CheckpointMeter";

export function HomeInteractiveHub() {
  return (
    <>
      <section
        className="hub-utility-bar"
        aria-label="Study Workflow and Checkpoint"
      >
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
                <span className="tag">{track.roadmapTag}</span>
              </div>
            </Link>
          );
        })}
      </section>
    </>
  );
}
