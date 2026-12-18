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
                Python, DSA,
                <br />
                SQL &amp; AI/ML.
              </h1>
              <p>Visual study notes, real diagrams, and hands-on scripts.</p>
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

            <div className="minimal-hero-visual">
              <img
                src={assetUrl(HERO_DIAGRAM)}
                alt="Software and data system architecture connecting API requests, cache, database, search index, and message queue"
                width={heroDims?.width}
                height={heroDims?.height}
                fetchPriority="high"
              />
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
          </footer>
        </div>
      </main>
    </CommandPaletteProvider>
  );
}
