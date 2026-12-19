import { GITHUB_REPO_URL, SITE_URL } from "@/data/site";
import {
  HUB_CMD_ITEMS,
  getTrackById,
  DAYS,
} from "@/data/curriculum";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
} from "@/components/CommandPalette";
import { ContinueLearning } from "@/components/ContinueLearning";
import { HomeWorkbench } from "@/components/HomeWorkbench";
import { HomeInteractiveHub } from "@/components/TrackExplorer";

export const metadata = { alternates: { canonical: SITE_URL } };

export default function HomePage() {
  const previews = DAYS.filter((day) => day.preview).slice(-4).reverse().map((day) => ({
    ...day.preview,
    slug: day.slug,
    dayCode: day.dayCode,
    num: String(day.dayNumber).padStart(2, "0"),
    sub: `${getTrackById(day.track).numLabel} · ${day.track.toUpperCase()}`,
  }));

  return (
    <CommandPaletteProvider
      cmdPlaceholder="Jump to any track, day, or topic (git, venv, round, modulo...)"
      cmdItems={HUB_CMD_ITEMS}
    >
      <main>
        <section className="wb-hero">
          <div className="wb-top-row">
            <BrandMark />
            <CommandPaletteTrigger label="Search" className="wb-search-btn" />
          </div>

          <h1 className="wb-display-row">
            <span className="wb-word-left">LEARN DEEPER.</span>
            <span className="wb-word-right">BUILD SHARPER.</span>
          </h1>

          <div className="wb-rule" aria-hidden="true" />

          <div className="wb-sub-row">
            <p className="wb-subtitle">
              Structured Python, DSA, SQL &amp; AI/ML tracks,
              <br className="wb-sub-break" /> real textbook diagrams, and
              hands-on coding labs built day by day.
            </p>
            <div className="wb-cta-pair">
              <ContinueLearning
                days={DAYS.map(({ slug, checklistIds }) => ({ slug, checklistIds }))}
              />
              <a className="btn-secondary" href="#tracks">
                <span>Explore Tracks</span>
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5v14m-6-6 6 6 6-6" />
                </svg>
              </a>
            </div>
          </div>

          <div className="wb-rule" aria-hidden="true" />

          {previews.length > 0 && <HomeWorkbench lessons={previews} />}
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
                GarryMarkus/python
              </a>
            </span>
          </footer>
        </div>
      </main>
    </CommandPaletteProvider>
  );
}
