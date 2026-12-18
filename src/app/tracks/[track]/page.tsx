import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DAYS,
  TRACKS,
  getTrackById,
  type CommandItem,
} from "@/data/curriculum";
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string }>;
}): Promise<Metadata> {
  const { track: trackId } = await params;
  const track = getTrackById(trackId);
  if (!track) return {};
  return {
    title: track.roadmapTitle,
    description: track.tagline,
  };
}

export default async function TrackPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track: trackId } = await params;
  const track = getTrackById(trackId);

  if (!track) {
    notFound();
  }

  const trackDays = DAYS.filter((day) => day.track === track.id);

  const cmdItems: CommandItem[] = [
    { href: "/", tag: "Hub", title: "Back to Study Hub" },
    ...trackDays.map((day) => ({
      href: `/days/${day.slug}/`,
      tag: day.dayCode,
      title: day.hubTitle,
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

        <TrackRoadmapView track={track} days={trackDays} />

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
