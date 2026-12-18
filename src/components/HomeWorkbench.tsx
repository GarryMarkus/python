"use client";

import { useState } from "react";
import { assetUrl, getImageDimensions } from "@/lib/assets";
import { SiteLink as Link } from "@/components/SiteLink";

interface WorkbenchLesson {
  num: string;
  dayCode: string;
  shortTitle: string;
  panelTitle: string;
  sub: string;
  slug: string;
  figLabel: string;
  imageSrc: string;
  imageAlt: string;
  prompt: string;
  hint: string;
  answer: string;
  explanation: string;
}

const WORKBENCH_LESSONS: WorkbenchLesson[] = [
  {
    num: "04",
    dayCode: "DAY 04",
    shortTitle: "Scope, Hints & PEP 8",
    panelTitle: "Day 04: Typing & Scope",
    sub: "TRACK 01 · PYTHON",
    slug: "day-04-scope-docstrings-typing-pep8",
    figLabel: "fig-04",
    imageSrc: "/images/ref-python-typing-map.png",
    imageAlt:
      "Quadrant diagram comparing duck typing, goose typing, static duck typing, and static typing in Python",
    prompt: "In what order does Python look up a variable name?",
    hint: "Four letters: inside the function, enclosing, module, then built-ins.",
    answer: "L -> E -> G -> B",
    explanation: "Local, Enclosing, Global, and finally Built-in names.",
  },
  {
    num: "03",
    dayCode: "DAY 03",
    shortTitle: "Functions & return",
    panelTitle: "Day 03: Docstrings",
    sub: "TRACK 01 · PYTHON",
    slug: "day-03-functions-return-defaults",
    figLabel: "fig-03",
    imageSrc: "/images/ref-docstring-help-terminal.png",
    imageAlt:
      "Terminal output showing Python help() displaying a function docstring",
    prompt: "What does a Python function return if it has no return line?",
    hint: "It is Python's built-in absence-of-value singleton.",
    answer: "None",
    explanation: "Without return, Python always returns None automatically.",
  },
  {
    num: "02",
    dayCode: "DAY 02",
    shortTitle: "Numbers & round()",
    panelTitle: "Day 02: Float Bits",
    sub: "TRACK 01 · PYTHON",
    slug: "day-02-numbers-arithmetic-rounding",
    figLabel: "fig-02",
    imageSrc: "/images/ref-float-range-precision-bits.png",
    imageAlt:
      "Bit-level diagram illustrating floating-point range and precision limits",
    prompt: "What is the type of 10 / 2 in Python 3?",
    hint: "True division (/) never drops the decimal point.",
    answer: "float (5.0)",
    explanation: "Use // for floor division when you want an integer quotient.",
  },
  {
    num: "01",
    dayCode: "DAY 01",
    shortTitle: "Git, venv & Strings",
    panelTitle: "Day 01: Variables",
    sub: "TRACK 01 · PYTHON",
    slug: "day-01-terminal-git-python-basics",
    figLabel: "fig-01",
    imageSrc: "/images/ref-variables-labels-not-boxes.png",
    imageAlt:
      "Diagram showing Python variables as reference labels attached to objects rather than boxes",
    prompt: "What data type does input() always return?",
    hint: "Even when a user types 42, you must cast it before math.",
    answer: "str",
    explanation: "input() always reads text; wrap with int() or float() for math.",
  },
];

export function HomeWorkbench() {
  const [selectedSlug, setSelectedSlug] = useState(WORKBENCH_LESSONS[0].slug);
  const [mode, setMode] = useState<"idle" | "hint" | "answer">("idle");

  const active =
    WORKBENCH_LESSONS.find((item) => item.slug === selectedSlug) ||
    WORKBENCH_LESSONS[0];
  const dims = getImageDimensions(active.imageSrc);

  function handleSelect(slug: string) {
    setSelectedSlug(slug);
    setMode("idle");
  }

  return (
    <section className="wb-grid" aria-label="Interactive lesson preview">
      <aside className="wb-panel wb-left">
        <div className="wb-panel-head">
          <span className="wb-panel-num">01</span>
          <span className="wb-panel-slash">/</span>
          <span className="wb-panel-label">LESSONS</span>
        </div>

        <div className="wb-lesson-list" role="tablist" aria-label="Preview lessons">
          {WORKBENCH_LESSONS.map((lesson) => {
            const isActive = lesson.slug === active.slug;
            return (
              <button
                key={lesson.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`wb-lesson-item${isActive ? " active" : ""}`}
                onClick={() => handleSelect(lesson.slug)}
              >
                <span className="wb-lesson-num">{lesson.num}</span>
                <span className="wb-lesson-copy">
                  <span className="wb-lesson-title">{lesson.shortTitle}</span>
                  <span className="wb-lesson-sub">{lesson.dayCode}</span>
                </span>
                {isActive && (
                  <svg
                    className="wb-chevron"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>

        <p className="wb-left-note">
          Select any lesson to inspect its textbook diagram and test your recall.
        </p>
      </aside>

      <div className="wb-center">
        <div className="wb-coord-row" aria-hidden="true">
          <span>{active.figLabel}</span>
          <span>track-01</span>
        </div>

        <div className="wb-stage">
          <div className="wb-stage-inner">
            <img
              src={assetUrl(active.imageSrc)}
              alt={active.imageAlt}
              width={dims?.width}
              height={dims?.height}
              fetchPriority="high"
            />
          </div>
        </div>

        <div className="wb-coord-row" aria-hidden="true">
          <span>{active.dayCode.toLowerCase()}</span>
          <span>python 3</span>
        </div>
      </div>

      <aside className="wb-panel wb-right">
        <div className="wb-panel-head">
          <span className="wb-panel-num">02</span>
          <span className="wb-panel-slash">/</span>
          <span className="wb-panel-label">QUICK CHECK</span>
        </div>

        <div className="wb-right-body">
          <div className="wb-check-meta">
            <h3>{active.panelTitle}</h3>
            <span>{active.sub}</span>
          </div>

          <p className="wb-prompt">{active.prompt}</p>

          <button
            type="button"
            className={`wb-answer-box${mode === "answer" ? " revealed" : ""}`}
            onClick={() => setMode(mode === "answer" ? "idle" : "answer")}
          >
            <span className="wb-answer-tag">
              {mode === "hint" ? "HINT" : "ANSWER"}
            </span>
            <span className="wb-answer-val">
              {mode === "idle"
                ? "Click to reveal..."
                : mode === "hint"
                ? active.hint
                : active.answer}
            </span>
          </button>

          {mode === "answer" && (
            <p className="wb-explain">{active.explanation}</p>
          )}
        </div>

        <div className="wb-right-actions">
          <div className="wb-btn-pair">
            <button
              type="button"
              className="wb-btn-subtle"
              onClick={() => setMode(mode === "hint" ? "idle" : "hint")}
            >
              Hint
            </button>
            <button
              type="button"
              className="wb-btn-subtle"
              onClick={() => setMode("idle")}
            >
              Reset
            </button>
          </div>
          <Link className="wb-btn-open" href={`/days/${active.slug}/`}>
            <span>Open Lesson</span>
            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </Link>
        </div>
      </aside>
    </section>
  );
}
