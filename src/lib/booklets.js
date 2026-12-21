import fs from "node:fs";
import path from "node:path";
import { DAYS, TRACKS } from "@/data/curriculum";

export function getDayPdfStat(day) {
  if (!day?.pdfHref) return null;
  const rel = day.pdfHref.replace(/^\/+/, "").split("/").join(path.sep);
  const candidates = [
    path.join(process.cwd(), "public", rel),
    path.join(
      process.cwd(),
      "latex",
      "chapters",
      day.track,
      day.slug,
      `${day.slug}.pdf`
    ),
  ];

  for (const candidate of candidates) {
    try {
      const stat = fs.statSync(candidate);
      if (stat.isFile() && stat.size > 0) {
        return { sizeBytes: stat.size };
      }
    } catch {
      // Check next candidate
    }
  }
  return null;
}

export function getBookletGroups() {
  return TRACKS.map((track) => {
    const booklets = DAYS.filter((day) => day.track === track.id)
      .map((day) => {
        const stat = getDayPdfStat(day);
        if (!stat) return null;
        return {
          slug: day.slug,
          dayNumber: day.dayNumber,
          dayCode: day.dayCode,
          title: day.hubTitle,
          summary: day.hubSummary,
          pdfHref: day.pdfHref,
          pdfGrayscaleHref: day.pdfGrayscaleHref,
          sizeBytes: stat.sizeBytes,
        };
      })
      .filter(Boolean);

    return {
      trackId: track.id,
      numLabel: track.numLabel,
      filterTabLabel: track.filterTabLabel,
      moduleTitle: track.moduleTitle,
      roadmapTag: track.roadmapTag,
      coverSrc: track.coverSrc,
      coverAlt: track.coverAlt,
      booklets,
    };
  }).filter((group) => group.booklets.length > 0);
}
