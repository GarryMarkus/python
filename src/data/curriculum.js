import { TRACKS as tracks } from "./tracks.js";
import day01 from "./days/day01.js";
import day02 from "./days/day02.js";
import day03 from "./days/day03.js";
import day04 from "./days/day04.js";

const lessons = [day01, day02, day03, day04];

export const TRACKS = tracks.map((track) => {
  const count = lessons.filter((day) => day.track === track.id).length;
  if (!count) return track;
  const status = `${count} ${count === 1 ? "Day" : "Days"} Live`;
  return {
    ...track,
    roadmapTag: "LIVE",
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
  return {
    ...day,
    dayCode: `DAY ${num}`,
    pillCode: `${track.numLabel} · D${num}`,
    checklistIds: day.checklistItems.map((item) => item.id),
    pagerPrev: pager(peers[index - 1], "<- Previous"),
    pagerNext: pager(peers[index + 1], "Next ->"),
  };
});

export const HUB_CMD_ITEMS = [
  {
    href: "/tracks/python/",
    tag: "Track 01 · Roadmap",
    title: "Python & Developer Foundations",
  },
  {
    href: "/tracks/dsa/",
    tag: "Track 02 · Roadmap",
    title: "Data Structures & Algorithms in Python",
  },
  {
    href: "/tracks/systems/",
    tag: "Track 03 · Roadmap",
    title: "SQL Performance & Data-Intensive Systems",
  },
  {
    href: "/tracks/ai/",
    tag: "Track 04 · Roadmap",
    title: "AI Engineering & Foundation Models",
  },
  {
    href: "/days/day-04-scope-docstrings-typing-pep8/",
    tag: "Track 01 · Day 04",
    title: "Scope (LEGB), Docstrings, Type Hints & PEP 8",
  },
  {
    href: "/days/day-03-functions-return-defaults/",
    tag: "Track 01 · Day 03",
    title: "Custom Functions (def), return & Default Arguments",
  },
  {
    href: "/days/day-02-numbers-arithmetic-rounding/",
    tag: "Track 01 · Day 02",
    title: "Numbers, Arithmetic & round()",
  },
  {
    href: "/days/day-02-numbers-arithmetic-rounding/#arithmetic",
    tag: "Day 02 · Math",
    title: "Operators (+ - * / // % **)",
  },
  {
    href: "/days/day-02-numbers-arithmetic-rounding/#projects",
    tag: "Day 02 · Labs",
    title: "Calculator & Split Tip Scripts",
  },
  {
    href: "/days/day-01-terminal-git-python-basics/",
    tag: "Track 01 · Day 01",
    title: "Terminal, Git, venv & Strings",
  },
  {
    href: "/days/day-01-terminal-git-python-basics/#git",
    tag: "Day 01 · Git",
    title: "Git Flow & .gitignore",
  },
  {
    href: "/days/day-01-terminal-git-python-basics/#projects",
    tag: "Day 01 · Labs",
    title: "Bio Formatter & Greeting CLI",
  },
];

export function getDayBySlug(slug) {
  return DAYS.find((d) => d.slug === slug);
}

export function getTrackById(id) {
  return TRACKS.find((t) => t.id === id);
}
