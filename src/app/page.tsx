import {
  DAYS,
  GITHUB_REPO_URL,
  HUB_CMD_ITEMS,
  LATEST_DAY,
  TRACKS,
} from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
  GitHubIconButton,
} from "@/components/CommandPalette";
import { HomeInteractiveHub } from "@/components/TrackExplorer";

export default function HomePage() {
  const latestHref = `/days/${LATEST_DAY.slug}/`;
  const liveTrackCount = TRACKS.filter((t) => !t.muted).length;

  return (
    <CommandPaletteProvider
      cmdPlaceholder="Jump to any track, day, or topic (git, venv, round, modulo...)"
      cmdItems={HUB_CMD_ITEMS}
    >
      <main>
        <section className="hero-stage">
          <div className="hero-masthead">
            <BrandMark pill="NOTES" />
            <div className="hero-masthead-actions">
              <GitHubIconButton />
              <CommandPaletteTrigger label="Search" />
            </div>
          </div>

          <div className="hub-hero">
            <div className="hero-eyebrow">
              <span className="status-dot" />
              <span>
                {liveTrackCount} OF {TRACKS.length} TRACKS ACTIVE ·{" "}
                {DAYS.length} LESSONS LIVE
              </span>
            </div>

            <h1>
              Learn Python, DSA, SQL &amp; AI/ML.
              <br className="hero-break" /> Concept by Concept.{" "}
              <span className="mapped-word">Mapped.</span>
            </h1>

            <p>
              Concise explanations, textbook diagrams, full video lectures, and
              hands-on coding scripts structured into clear track roadmaps.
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
                <span>Explore {TRACKS.length} Tracks</span>
              </a>
            </div>

            <div className="hero-meta-strip" aria-label="Study hub highlights">
              <span>Visual Diagrams</span>
              <span className="hero-meta-dot" aria-hidden="true">
                ·
              </span>
              <span>Video &amp; Doc Sources</span>
              <span className="hero-meta-dot" aria-hidden="true">
                ·
              </span>
              <span>Labs &amp; Checklists</span>
            </div>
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
            <span className="footer-status">
              <span className="status-dot" />
              Track 01 · Day 04 live
            </span>
          </footer>
        </div>
      </main>
    </CommandPaletteProvider>
  );
}
