import { pageMetadata } from "@/data/site";
import { notFound } from "next/navigation";
import { DAYS, TRACKS, getTrackById } from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
} from "@/components/CommandPalette";
import { EditorialTopbar } from "@/components/EditorialTopbar";
import { TrackRoadmapView } from "@/components/TrackRoadmapView";
import { SiteFooter } from "@/components/SiteFooter";

export const dynamicParams = false;

export function generateStaticParams() {
  return TRACKS.map((track) => ({ track: track.id }));
}

export async function generateMetadata({ params }) {
  const { track: trackId } = await params;
  const track = getTrackById(trackId);
  if (!track) return {};
  return pageMetadata(`/tracks/${track.id}/`, track.roadmapTitle, track.tagline);
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

export default async function TrackPage({ params }) {
  const { track: trackId } = await params;
  const track = getTrackById(trackId);

  if (!track) {
    notFound();
  }

  const trackIdx = TRACKS.findIndex((t) => t.id === track.id);
  const trackDays = DAYS.filter((day) => day.track === track.id);
  const isLive = trackDays.length > 0;
  const cleanTitle = track.roadmapTitle.replace(/^\d+\s*·\s*/, "");

  const cmdItems = [
    { href: "/", tag: "Home", title: "Back to Study Hub" },
    ...trackDays.map((day) => ({
      href: `/days/${day.slug}/`,
      tag: day.dayCode,
      title: day.hubTitle,
      keywords: day.keywords.join(" "),
    })),
    ...TRACKS.filter((t) => t.id !== track.id).map((other) => ({
      href: `/tracks/${other.id}/`,
      tag: other.numLabel,
      title: other.moduleTitle,
    })),
    { href: "/booklets/", tag: "PDF Index", title: "Chapter Index" },
  ];

  const firstDay = trackDays[0];

  return (
    <div className="ed-page">
      <CommandPaletteProvider
        cmdPlaceholder="Jump to any lesson or switch tracks..."
        cmdItems={cmdItems}
      >
        <EditorialTopbar>
          <div className="book-topbar-inner">
            <BrandMark />

            <nav className="book-nav" aria-label="Primary">
              <Link href="/">Home</Link>
              <Link href="/tracks/python/" aria-current={track.id === "python" ? "page" : undefined}>
                Python
              </Link>
              <Link href="/tracks/dsa/" aria-current={track.id === "dsa" ? "page" : undefined}>
                DSA
              </Link>
              <Link href="/tracks/systems/" aria-current={track.id === "systems" ? "page" : undefined}>
                SQL
              </Link>
              <Link href="/tracks/ai/" aria-current={track.id === "ai" ? "page" : undefined}>
                AI
              </Link>
              <Link href="/booklets/">Booklets</Link>
            </nav>

            <div className="book-topbar-actions">
              <CommandPaletteTrigger
                label={<span className="book-search-label">Search</span>}
                className="book-search-trigger"
              />
              {firstDay ? (
                <Link className="book-btn-ink" href={`/days/${firstDay.slug}/`}>
                  Start
                </Link>
              ) : (
                <Link className="book-btn-ink" href="/tracks/python/">
                  Part I
                </Link>
              )}
            </div>
          </div>

          <nav className="book-nav-mobile" aria-label="Tracks">
            <Link href="/">Home</Link>
            <Link href="/tracks/python/" aria-current={track.id === "python" ? "page" : undefined}>
              Python
            </Link>
            <Link href="/tracks/dsa/" aria-current={track.id === "dsa" ? "page" : undefined}>
              DSA
            </Link>
            <Link href="/tracks/systems/" aria-current={track.id === "systems" ? "page" : undefined}>
              SQL
            </Link>
            <Link href="/tracks/ai/" aria-current={track.id === "ai" ? "page" : undefined}>
              AI
            </Link>
            <Link href="/booklets/">Booklets</Link>
          </nav>
        </EditorialTopbar>

        <main className="book-page-shell">
          <section className="book-hero is-subpage" aria-label={cleanTitle}>
            <p className="book-edition-label">
              Part {ROMAN[trackIdx] ?? trackIdx + 1} · {isLive ? "Active" : "Queued"}
            </p>
            <h1 className="book-hero-title">{track.moduleTitle}</h1>
            <p className="book-hero-deck">{track.tagline}</p>
            <div className="book-hero-actions">
              {firstDay ? (
                <Link className="book-btn-ink is-lg" href={`/days/${firstDay.slug}/`}>
                  <span>Begin {firstDay.dayCode}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              ) : (
                <Link className="book-btn-ink is-lg" href="/tracks/python/">
                  <span>Explore Part I</span>
                  <span aria-hidden="true">→</span>
                </Link>
              )}
              <Link className="book-text-link" href="/booklets/">
                <span>Printable Booklets</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </section>

          <div className="book-folio">
            <TrackRoadmapView
              track={track}
              tracks={TRACKS.map(({ id, filterTabLabel }) => ({
                id,
                filterTabLabel: filterTabLabel.replace(/^\d+\s+/, ""),
              }))}
              days={trackDays.map((day) => ({
                slug: day.slug,
                dayCode: day.dayCode,
                dayNumber: day.dayNumber,
                hubTitle: day.hubTitle,
                hubSummary: day.hubSummary,
                checklistIds: day.checklistIds,
                quizCount: day.quizQuestions.length,
                pdfHref: day.pdfHref,
                topics: day.outline.slice(0, 4).map((item) =>
                  item.pillLabel.replace(/^\d+\s+/, "")
                ),
              }))}
            />

            <SiteFooter />
          </div>
          <div className="book-horizon-stage" aria-hidden="true" />
        </main>
      </CommandPaletteProvider>
    </div>
  );
}
