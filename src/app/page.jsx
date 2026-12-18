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
import { HomeProgressIndicator } from "@/components/HomeProgressIndicator";
import { HomeWorkbench } from "@/components/HomeWorkbench";
import { HomeInteractiveHub } from "@/components/TrackExplorer";

export default function HomePage() {
  const latestHref = `/days/${LATEST_DAY.slug}/`;

  return (
    <CommandPaletteProvider
      cmdPlaceholder="Jump to any track, day, or topic (git, venv, round, modulo...)"
      cmdItems={HUB_CMD_ITEMS}
    >
      <main>
        <section className="dash-shell" aria-label="Study hub hero">
          <div className="dash-frame">
            <header className="wb-top-row">
              <BrandMark />
              <nav className="wb-top-actions" aria-label="Primary navigation">
                <a className="wb-nav-link" href="#tracks">
                  Explore Tracks
                </a>
                <CommandPaletteTrigger label="Search" className="wb-search-btn" />
              </nav>
            </header>

            <HomeWorkbench
              headerSlot={
                <>
                  <h1 className="dash-title">Python &amp; AI/ML Study Hub</h1>
                  <HomeProgressIndicator />
                  <Link className="dash-cta" href={latestHref}>
                    <span>Continue Learning</span>
                    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </Link>
                </>
              }
            />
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
