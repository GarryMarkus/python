import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { DAYS, TRACKS, HUB_CMD_ITEMS, lessonCommands } from "../src/data/curriculum.js";
import { resumeDay } from "../src/lib/resume.js";
import { filterCommands } from "../src/lib/search.js";

function unique(values) {
  assert.equal(new Set(values).size, values.length);
}

test("published days have unique routes, quiz ids and storage keys", () => {
  unique(DAYS.map((day) => day.slug));
  unique(DAYS.map((day) => `${day.track}-${day.dayNumber}`));
  unique(DAYS.flatMap((day) => day.checklistIds));
  unique(DAYS.flatMap((day) => day.quizQuestions.map((q) => q.id)));
  for (const day of DAYS) {
    assert.ok(TRACKS.some((track) => track.id === day.track));
    assert.ok(day.checklistIds.length && day.quizQuestions.length);
    const content = readFileSync(
      `src/content/${day.contentFolder}/${day.contentFile}.jsx`,
      "utf8"
    );
    for (const { href } of day.outline) {
      if (href !== "#practice") assert.ok(content.includes(`id="${href.slice(1)}"`), href);
      assert.ok(lessonCommands(day).some((item) => item.href === href));
    }
    for (const [, src] of content.matchAll(/src="(\/images\/[^"]+)"/g)) {
      assert.ok(existsSync(`public${src}`), src);
    }
    for (const q of day.quizQuestions) {
      assert.equal(q.options.filter((opt) => opt.correct).length, 1, q.id);
    }
  }
});

test("the pager links only adjacent lessons in the same track", () => {
  for (const track of TRACKS) {
    const days = DAYS.filter((day) => day.track === track.id);
    days.forEach((day, i) => {
      assert.equal(day.pagerPrev?.href, i ? `/days/${days[i - 1].slug}/` : undefined);
      assert.equal(day.pagerNext?.href, days[i + 1] ? `/days/${days[i + 1].slug}/` : undefined);
    });
  }
});

test("search covers suggested terms, punctuation and section links", () => {
  assert.ok(filterCommands(HUB_CMD_ITEMS, "modulo").some((item) =>
    item.href.endsWith("/#arithmetic")
  ));
  assert.ok(filterCommands(HUB_CMD_ITEMS, "two sum").some((item) =>
    item.href.includes("dsa-03-counting-dict-lookup")
  ));
  for (const [track, number, query, href] of [
    ["python", 1, "quiz", "#practice"],
    ["python", 2, "modulo", "#arithmetic"],
    ["python", 3, "leap", "#projects"],
    ["python", 4, "pep8", "#pep8"],
    ["python", 5, "watchlist", "#projects"],
    ["python", 7, "pathlib", "#file-io"],
    ["python", 8, "json", "#json"],
    ["python", 9, "pytest", "#pytest-tools"],
    ["dsa", 1, "watermelon", "#parity-check"],
    ["dsa", 4, "217", "#duplicate-detection"],
    ["dsa", 5, "simulation", "#light-simulation"],
  ]) {
    const day = DAYS.find((d) => d.track === track && d.dayNumber === number);
    assert.ok(filterCommands(lessonCommands(day), query).some((item) => item.href === href));
  }
});

test("every published day has color and grayscale latex sources and compiled pdfs", () => {
  for (const day of DAYS) {
    const base = `latex/chapters/${day.track}/${day.slug}/${day.slug}`;
    assert.ok(existsSync(`${base}.tex`), `missing ${base}.tex`);
    assert.ok(existsSync(`${base}.pdf`), `missing ${base}.pdf`);
    assert.ok(existsSync(`${base}_grayscale.tex`), `missing ${base}_grayscale.tex`);
    assert.ok(existsSync(`${base}_grayscale.pdf`), `missing ${base}_grayscale.pdf`);
    assert.equal(day.pdfHref, `/module-pdfs/${day.track}/${day.slug}.pdf`);
    assert.equal(day.pdfGrayscaleHref, `/module-pdfs/${day.track}/${day.slug}_grayscale.pdf`);
  }
});

test("resume prioritizes a started lesson, then the first unfinished lesson", () => {
  const days = [{ checklistIds: ["a"] }, { checklistIds: ["b", "c"] }];
  assert.equal(resumeDay(days, new Set()), days[0]);
  assert.equal(resumeDay(days, new Set(["b"])), days[1]);
  assert.equal(resumeDay(days, new Set(["b", "c"])), days[0]);
  assert.equal(resumeDay(days, new Set(["a", "b", "c"])), days[1]);
  assert.equal(resumeDay([], new Set()), undefined);
});
