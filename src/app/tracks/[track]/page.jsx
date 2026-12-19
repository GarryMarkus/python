import { pageMetadata } from "@/data/site";
import { notFound } from "next/navigation";
import { DAYS, TRACKS, getTrackById } from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
  GitHubIconButton,
} from "@/components/CommandPalette";
import { TrackRoadmapView } from "@/components/TrackRoadmapView";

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

export default async function TrackPage({ params }) {
  const { track: trackId } = await params;
  const track = getTrackById(trackId);

  if (!track) {
    notFound();
  }

  const trackDays = DAYS.filter((day) => day.track === track.id);

  const cmdItems = [
    { href: "/", tag: "Hub", title: "Back to Study Hub" },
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
  ];

  return (
    <CommandPaletteProvider
      cmdPlaceholder="Jump to any lesson or switch tracks..."
      cmdItems={cmdItems}
    >
      <main className="hub-container track-roadmap-shell">
        <div className="page-masthead">
          <div className="page-masthead-left">
            <BrandMark pill={track.numLabel} />
            <Link className="page-masthead-back" href="/#tracks">
              &lt;- All Tracks
            </Link>
          </div>
          <div className="hero-masthead-actions">
            <GitHubIconButton />
            <CommandPaletteTrigger label="Jump" />
          </div>
        </div>

        <TrackRoadmapView
          track={track}
          tracks={TRACKS.map(({ id, filterTabLabel }) => ({ id, filterTabLabel }))}
          days={trackDays.map((day) => ({
            slug: day.slug,
            dayCode: day.dayCode,
            dayNumber: day.dayNumber,
            hubTitle: day.hubTitle,
            hubSummary: day.hubSummary,
            checklistIds: day.checklistIds,
            topics: day.outline.slice(0, 4).map((item) =>
              item.pillLabel.replace(/^\d+\s+/, "")
            ),
          }))}
        />

        <footer className="footer">
          <span>
            <Link href="/">&lt;- Study Hub</Link> · {track.numLabel} ·{" "}
            {track.moduleTitle}
          </span>
          <span className="footer-status">
            <span className="status-dot" />
            {track.moduleMeta}
          </span>
        </footer>
      </main>
    </CommandPaletteProvider>
  );
}
