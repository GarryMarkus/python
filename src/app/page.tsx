import {
  GITHUB_REPO_URL,
  HUB_CMD_ITEMS,
  LATEST_DAY,
} from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";
import { Topbar } from "@/components/Topbar";
import { HomeInteractiveHub } from "@/components/TrackExplorer";

export default function HomePage() {
  const latestHref = `/days/${LATEST_DAY.slug}/`;

  return (
    <>
      <Topbar
        pillText="NOTES"
        brandHref="/"
        navAriaLabel="Main"
        navItems={[
          { label: "Tracks", href: "#tracks" },
          { label: "Curriculum", href: "#curriculum" },
          { label: "Latest", href: latestHref },
          { label: "GitHub", href: GITHUB_REPO_URL, external: true },
        ]}
        searchLabel="Search"
        searchAriaLabel="Open command palette"
        cmdPlaceholder="Jump to any track, day, or topic (git, venv, round, modulo...)"
        cmdItems={HUB_CMD_ITEMS}
      />

      <main>
        <section className="hero-stage">
          <div className="hub-hero">
            <h1>
              Learn Python, DSA, SQL &amp; AI/ML.
              <br className="hero-break" /> Concept by Concept.{" "}
              <span className="mapped-word">Mapped.</span>
            </h1>
            <p>
              Simple written explanations, clean diagrams, full video lectures,
              and hands-on coding labs built day by day.
            </p>
            <div className="hero-cta-row">
              <Link className="btn-primary-dark" href={latestHref}>
                <span>Continue {LATEST_DAY.dayCode.replace("DAY ", "Day ")}</span>
                <svg className="ico" viewBox="0 0 24 24">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
              <a className="btn-secondary" href="#curriculum">
                <svg className="ico" viewBox="0 0 24 24">
                  <path d="M4 6h16M4 12h16M4 18h10" />
                </svg>
                <span>Browse Curriculum</span>
              </a>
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
    </>
  );
}
