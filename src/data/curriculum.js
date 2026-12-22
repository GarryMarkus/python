import { TRACKS as tracks } from "./tracks.js";
import day01 from "./days/day01.js";
import day02 from "./days/day02.js";
import day03 from "./days/day03.js";
import day04 from "./days/day04.js";
import day05 from "./days/day05.js";
import day06 from "./days/day06.js";
import day07 from "./days/day07.js";
import day08 from "./days/day08.js";
import day09 from "./days/day09.js";
import day10 from "./days/day10.js";
import day11 from "./days/day11.js";
import day12 from "./days/day12.js";
import day13 from "./days/day13.js";
import dsa01 from "./dsa/dsa01.js";
import dsa02 from "./dsa/dsa02.js";
import dsa03 from "./dsa/dsa03.js";
import dsa04 from "./dsa/dsa04.js";
import dsa05 from "./dsa/dsa05.js";

const lessons = [
  day01, day02, day03, day04, day05, day06, day07, day08, day09, day10, day11, day12, day13,
  dsa01, dsa02, dsa03, dsa04, dsa05,
];

export const TRACKS = tracks.map((track) => {
  const count = lessons.filter((day) => day.track === track.id).length;
  if (!count) return track;
  const unitLabel =
    track.id === "python"
      ? count === 1 ? "Day" : "Days"
      : count === 1 ? "Module" : "Modules";
  const status = `${count} ${unitLabel} Open`;
  return {
    ...track,
    roadmapTag: "ACTIVE",
    moduleMeta: status.toUpperCase(),
    roadmapSub: `${track.roadmapSub} · ${status}`,
  };
});

function pager(day, dir) {
  if (!day) return null;
  return { href: `/days/${day.slug}/`, dir, title: day.pageTitle };
}

export const DAYS = lessons.map((day) => {
  const track = getTrackById(day.track);
  const peers = lessons.filter((item) => item.track === day.track);
  const index = peers.indexOf(day);
  const num = String(day.dayNumber).padStart(2, "0");
  const isDsa = day.track === "dsa";
  const contentFolder = day.contentFolder ?? "days";
  const contentFile = day.contentFile ?? `day${num}`;
  return {
    ...day,
    contentFolder,
    contentFile,
    dayCode: isDsa ? `DSA ${num}` : `DAY ${num}`,
    pillCode: `${track.numLabel} · D${num}`,
    pdfHref: `/module-pdfs/${day.track}/${day.slug}.pdf`,
    pdfGrayscaleHref: `/module-pdfs/${day.track}/${day.slug}_grayscale.pdf`,
    checklistIds: day.checklistItems.map((item) => item.id),
    pagerPrev: pager(peers[index - 1], "<- Previous"),
    pagerNext: pager(peers[index + 1], "Next ->"),
  };
});

export function sectionCommands(day, prefix = "") {
  return day.outline.map((item) => ({
    href: prefix + item.href,
    tag: `${day.dayCode} · ${item.pillLabel}`,
    title: item.sideLabel.replace(/^\d+ · /, ""),
    keywords: item.search ?? "",
  }));
}

export function lessonCommands(day) {
  return [
    { href: "/", tag: "Hub", title: "Back to Study Hub" },
    { href: "/booklets/", tag: "PDF", title: "Chapter Index (Printable Booklets)", keywords: "pdf latex download print" },
    ...sectionCommands(day),
    ...[day.pagerPrev, day.pagerNext].filter(Boolean).map((link) => ({
      href: link.href, tag: link.dir, title: link.title,
    })),
  ];
}

export const HUB_CMD_ITEMS = [
  { href: "/booklets/", tag: "PDF Index", title: "Chapter Index (Printable Booklets)", keywords: "pdf latex booklets download print" },
  ...TRACKS.map((track) => ({
    href: `/tracks/${track.id}/`,
    tag: `${track.numLabel} · Roadmap`,
    title: track.moduleTitle,
  })),
  ...[...DAYS].reverse().flatMap((day) => {
    const href = `/days/${day.slug}/`;
    return [
      { href, tag: day.dayCode, title: day.hubTitle, keywords: day.keywords.join(" ") },
      ...sectionCommands(day, href),
    ];
  }),
];

export function getDayBySlug(slug) {
  return DAYS.find((d) => d.slug === slug);
}

export function getTrackById(id) {
  return TRACKS.find((t) => t.id === id);
}
