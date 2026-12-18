import { assetUrl, getImageDimensions } from "@/lib/assets";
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
import { HomeInteractiveHub } from "@/components/TrackExplorer";

const HERO_DIAGRAM = "/images/hero-system-sketch.webp";

export default function HomePage() {
  const latestHref = `/days/${LATEST_DAY.slug}/`;
  const latestDayLabel = LATEST_DAY.dayCode.replace("DAY ", "Day ");
  const heroDims = getImageDimensions(HERO_DIAGRAM);

  return (
    <CommandPaletteProvider
      cmdPlaceholder="Jump to any track, day, or topic (git, venv, round, modulo...)"
      cmdItems={HUB_CMD_ITEMS}
    >
      <main>
        <section className="hero-stage">
          <div className="minimal-hero">
            <div className="minimal-hero-copy">
              <BrandMark />
              <h1>
                See how real
                <br />
                software fits
                <br />
                together.
              </h1>
              <p>
                Notes, textbook diagrams, and scripts covering the Python,
                algorithms, databases, and AI layers behind modern apps.
              </p>
              <div className="minimal-hero-actions">
                <Link className="btn-primary-dark" href={latestHref}>
                  <span>Continue {latestDayLabel}</span>
                  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </Link>
                <CommandPaletteTrigger
                  label="Search"
                  className="btn-icon hero-search-btn"
                />
              </div>
            </div>

            <figure className="hero-plate">
              <div className="hero-plate-canvas">
                <img
                  src={assetUrl(HERO_DIAGRAM)}
                  alt="Architecture diagram showing how client API requests flow through application code, an in-memory cache, a primary database, a full-text search index, and a message queue"
                  width={heroDims?.width}
                  height={heroDims?.height}
                  fetchPriority="high"
                />
              </div>
              <figcaption>
                The core layers behind a real system — application code, cache,
                database, search, and queues — mapped across the four tracks
                below.
              </figcaption>
            </figure>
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
