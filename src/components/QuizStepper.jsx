"use client";

import { useState } from "react";
import { InlineText } from "@/components/InlineText";
import { saveProgress, useProgress } from "@/lib/progress";

function readAnswers(data) {
  try {
    return JSON.parse(data) ?? {};
  } catch {
    return {};
  }
}

export function QuizStepper({ questions, slug }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const key = `studyhub-quiz-${slug}`;
  const answers = readAnswers(useProgress(key));
  const selectedOptions = questions.map(({ id, options }) => {
    const index = answers[id];
    return Number.isInteger(index) && options[index] ? index : null;
  });
  const results = questions.map((q, i) => q.options[selectedOptions[i]]?.correct);
  const scoreCount = results.filter(Boolean).length;

  function reset() {
    saveProgress(key, null);
    setCurrentIdx(0);
  }

  return (
    <div className="quiz-stepper">
      <div className="quiz-stepper-head">
        <span data-quiz-counter>
          Question {currentIdx + 1} of {questions.length}
        </span>
        <div className="quiz-dots">
          {questions.map((q, idx) => {
            const cls = ["q-dot"];
            if (idx === currentIdx) cls.push("active");
            if (results[idx] === true) cls.push("done-ok");
            if (results[idx] === false) cls.push("done-err");
            return (
              <button
                key={q.id}
                type="button"
                className={cls.join(" ")}
                aria-label={`Question ${idx + 1}`}
                onClick={() => setCurrentIdx(idx)}
              />
            );
          })}
        </div>
        <span data-quiz-score>
          Score: {scoreCount} / {questions.length}
        </span>
      </div>

      {questions.map((q, idx) => {
        const picked = selectedOptions[idx];
        const hasAnswered = picked !== null;
        const pickedCorrect = results[idx];

        return (
          <div
            key={q.id}
            className={`quiz-item${idx === currentIdx ? " active" : ""}`}
          >
            <p className="quiz-question">
              <InlineText parts={q.question} />
            </p>
            <div className="quiz-options">
              {q.options.map((opt, oIdx) => {
                const optClasses = ["quiz-opt"];
                if (hasAnswered) {
                  if (opt.correct) optClasses.push("correct");
                  else if (picked === oIdx) optClasses.push("wrong");
                }
                return (
                  <button
                    key={oIdx}
                    className={optClasses.join(" ")}
                    type="button"
                    aria-pressed={picked === oIdx}
                    onClick={() => saveProgress(
                      key,
                      JSON.stringify({ ...answers, [q.id]: oIdx })
                    )}
                  >
                    <InlineText parts={opt.label} />
                  </button>
                );
              })}
            </div>
            <div className="quiz-feedback" aria-live="polite">
              {hasAnswered
                ? pickedCorrect
                  ? `Correct: ${q.explanation}`
                  : `Not quite: ${q.explanation}`
                : ""}
            </div>
          </div>
        );
      })}

      <div className="quiz-stepper-foot">
        <button
          className="btn-secondary"
          type="button"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
        >
          &larr; Prev
        </button>
        <button className="btn-secondary" type="button" onClick={reset}>
          Reset quiz
        </button>
        <button
          className="btn-primary-dark"
          type="button"
          disabled={currentIdx === questions.length - 1}
          onClick={() =>
            setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
          }
        >
          Next &rarr;
        </button>
      </div>
    </div>
  );
}
