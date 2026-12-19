import { DAYS, TRACKS } from "@/data/curriculum";
import { SITE_URL } from "@/data/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Python & AI/ML Study Hub",
    "",
    "Study notes, diagrams, lectures and hands-on programming labs.",
    "",
    "## Track Roadmaps",
    `- [Home & Learning Tracks](${SITE_URL}/)`,
    ...TRACKS.map((track) =>
      `- [${track.numLabel} · ${track.moduleTitle}](${SITE_URL}/tracks/${track.id}/)`
    ),
    "",
    "## Live Lessons",
    ...DAYS.map((day) => `- [${day.pageTitle}](${SITE_URL}/days/${day.slug}/)`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
