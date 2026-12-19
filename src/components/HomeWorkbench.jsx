"use client";

import { useState } from "react";
import { assetUrl, getImageDimensions } from "@/lib/assets";
import { SiteLink as Link } from "@/components/SiteLink";

export function HomeWorkbench({ lessons }) {
  const [selectedSlug, setSelectedSlug] = useState(lessons[0].slug);
  const [mode, setMode] = useState("idle");

  const active =
    lessons.find((item) => item.slug === selectedSlug) ||
    lessons[0];
  const dims = getImageDimensions(active.imageSrc);

  function handleSelect(slug) {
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
          {lessons.map((lesson) => {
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
