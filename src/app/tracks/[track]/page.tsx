import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DAYS,
  GITHUB_REPO_URL,
  LATEST_DAY,
  TRACKS,
  getTrackById,
  type CommandItem,
} from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";
import { Topbar } from "@/components/Topbar";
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
  const latestHref = `/days/${LATEST_DAY.slug}/`;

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
    <>
      <Topbar
        pillText={track.numLabel}
        brandHref="/"
        navAriaLabel="Track Navigation"
        navItems={[
          { label: "All Tracks", href: "/#tracks" },
          { label: "Roadmap", href: "#roadmap" },
          { label: "Latest", href: latestHref },
          { label: "GitHub", href: GITHUB_REPO_URL, external: true },
        ]}
        searchLabel="Jump"
        searchAriaLabel="Open command palette"
        cmdPlaceholder="Jump to any lesson or switch tracks..."
        cmdItems={cmdItems}
      />

      <main className="hub-container track-roadmap-shell">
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
    </>
  );
}
