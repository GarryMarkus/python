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
import { HeroCheckpointCell } from "@/components/CheckpointMeter";
import { HomeInteractiveHub } from "@/components/TrackExplorer";

export default function HomePage() {
  const latestHref = `/days/${LATEST_DAY.slug}/`;
  const latestDayLabel = LATEST_DAY.dayCode.replace("DAY ", "Day ");

  return (
    <CommandPaletteProvider
      cmdPlaceholder="Jump to any track, day, or topic (git, venv, round, modulo...)"
      cmdItems={HUB_CMD_ITEMS}
    >
      <main>
        <section className="hero-stage">
          <div className="spec-sheet">
            <div className="spec-meta-row">
              <div className="spec-meta-brand">
                <BrandMark />
              </div>
              <div className="spec-meta-mid">
                FIELD MANUAL · PYTHON · DSA · SQL · AI/ML
              </div>
              <CommandPaletteTrigger
                label="Search"
                className="spec-search-cell"
              />
            </div>

            <div className="spec-main-grid">
              <div className="spec-title-cell">
                <span className="spec-index-label">00 // STUDY INDEX</span>
                <h1>
                  Python, DSA,
                  <br />
                  SQL &amp; AI/ML.{" "}
                  <span className="mapped-word">Mapped.</span>
                </h1>
                <p>
                  Clear notes, textbook diagrams, full video lectures, and
                  hands-on scripts organized into step-by-step track roadmaps.
                </p>
                <div className="spec-action-row">
                  <Link className="btn-primary-dark" href={latestHref}>
                    <span>Continue {latestDayLabel}</span>
                    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </Link>
                  <a className="btn-secondary" href="#tracks">
                    <span>Explore Tracks</span>
                  </a>
                </div>
              </div>

              <div className="spec-terminal-cell" aria-label="Study Hub overview code">
                <div className="spec-terminal-head">
                  <span>study_hub.py</span>
                  <span>PYTHON 3</span>
                </div>
                <pre className="spec-terminal-code">
                  <code>
                    <span className="syn-var">TRACKS</span> = [
                    <span className="syn-str">&quot;python&quot;</span>,{" "}
                    <span className="syn-str">&quot;dsa&quot;</span>,{" "}
                    <span className="syn-str">&quot;sql&quot;</span>,{" "}
                    <span className="syn-str">&quot;ai&quot;</span>]{"\n"}
                    <span className="syn-var">LOOP</span> = ({"\n"}
                    {"  "}
                    <span className="syn-str">&quot;read&quot;</span>,{" "}
                    <span className="syn-str">&quot;watch&quot;</span>,{" "}
                    <span className="syn-str">&quot;code&quot;</span>,{" "}
                    <span className="syn-str">&quot;verify&quot;</span>
                    {"\n"}){"\n\n"}
                    <span className="syn-key">current</span> = {"{"}{"\n"}
                    {"  "}
                    <span className="syn-str">&quot;day&quot;</span>:{" "}
                    <span className="syn-num">
                      {LATEST_DAY.dayNumber}
                    </span>,{"\n"}
                    {"  "}
                    <span className="syn-str">&quot;topic&quot;</span>:{" "}
                    <span className="syn-str">&quot;scope, hints, pep8&quot;</span>
                    {"\n"}
                    {"}"}
                  </code>
                </pre>
                <div className="spec-terminal-out">
                  <Link className="spec-term-link" href={latestHref}>
                    <span className="spec-term-prompt">&gt;</span>
                    <span>
                      open({LATEST_DAY.dayCode.toLowerCase().replace(" ", "_")})
                    </span>
                    <span className="spec-term-arrow">-&gt;</span>
                  </Link>
                  <Link className="spec-term-link" href="/tracks/python/">
                    <span className="spec-term-prompt">&gt;</span>
                    <span>open(track_01_roadmap)</span>
                    <span className="spec-term-arrow">-&gt;</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="spec-ledger-row">
              <div className="spec-step-cell">
                <span className="spec-step-num s1">01</span>
                <div>
                  <div className="spec-step-title">Read</div>
                  <div className="spec-step-sub">Visual notes</div>
                </div>
              </div>
              <div className="spec-step-cell">
                <span className="spec-step-num s2">02</span>
                <div>
                  <div className="spec-step-title">Watch</div>
                  <div className="spec-step-sub">Full lectures</div>
                </div>
              </div>
              <div className="spec-step-cell">
                <span className="spec-step-num s3">03</span>
                <div>
                  <div className="spec-step-title">Code</div>
                  <div className="spec-step-sub">Build scripts</div>
                </div>
              </div>
              <div className="spec-step-cell">
                <span className="spec-step-num s4">04</span>
                <div>
                  <div className="spec-step-title">Verify</div>
                  <div className="spec-step-sub">Quiz &amp; push</div>
                </div>
              </div>
              <HeroCheckpointCell />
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
