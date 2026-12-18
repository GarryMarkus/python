import {
  GITHUB_REPO_URL,
  HUB_CMD_ITEMS,
  LATEST_DAY,
} from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
} from "@/components/CommandPalette";
import { HomeLatestCheckpoint } from "@/components/CheckpointMeter";
import { HomeInteractiveHub } from "@/components/TrackExplorer";

export default function HomePage() {
  const latestHref = `/days/${LATEST_DAY.slug}/`;

  return (
    <CommandPaletteProvider
      cmdPlaceholder="Jump to any track, day, or topic (git, venv, round, modulo...)"
      cmdItems={HUB_CMD_ITEMS}
    >
      <main>
        <section className="hero-stage">
          <div className="hub-hero-grid">
            <div className="hero-copy">
              <div className="hero-brand-line">
                <BrandMark />
              </div>

              <h1>
                Python, DSA, SQL
                <br className="hero-break" /> &amp; AI/ML.{" "}
                <span className="mapped-word">Mapped.</span>
              </h1>

              <p>
                Beginner-friendly notes, textbook diagrams, full video lectures,
                and hands-on coding scripts — built day by day into clean track
                roadmaps.
              </p>

              <div className="hero-cta-row">
                <Link className="btn-primary-dark" href={latestHref}>
                  <span>
                    Continue {LATEST_DAY.dayCode.replace("DAY ", "Day ")}
                  </span>
                  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </Link>
                <a className="btn-secondary" href="#tracks">
                  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                  <span>Explore Tracks</span>
                </a>
                <CommandPaletteTrigger
                  label="Search"
                  className="btn-icon hero-search-btn"
                />
              </div>
            </div>

            <aside className="hero-panel" aria-label="Study loop and checkpoint">
              <div className="mini-label">HOW EACH DAY WORKS</div>
              <ol className="hero-steps-list">
                <li className="hero-step-row">
                  <span className="hero-step-num s1">01 · READ</span>
                  <span className="hero-step-name">Visual Notes</span>
                </li>
                <li className="hero-step-row">
                  <span className="hero-step-num s2">02 · WATCH</span>
                  <span className="hero-step-name">Videos &amp; Docs</span>
                </li>
                <li className="hero-step-row">
                  <span className="hero-step-num s3">03 · CODE</span>
                  <span className="hero-step-name">Build Scripts</span>
                </li>
                <li className="hero-step-row">
                  <span className="hero-step-num s4">04 · VERIFY</span>
                  <span className="hero-step-name">Quiz &amp; Push</span>
                </li>
              </ol>

              <div className="hero-panel-divider" />

              <HomeLatestCheckpoint />
            </aside>
          </div>
        </section>

        <div className="hub-container">
          <HomeInteractiveHub />

          <footer className="footer">
            <span>
              Python &amp; AI/ML Study Hub ·{" "}
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                GarryMarkus/python-and-AIML-learning
              </a>
            </span>
          </footer>
        </div>
      </main>
    </CommandPaletteProvider>
  );
}
