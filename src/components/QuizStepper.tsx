"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/data/curriculum";
import { InlineText } from "@/components/InlineText";

export function QuizStepper({ questions }: { questions: QuizQuestion[] }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<(number | null)[]>(
    () => new Array(questions.length).fill(null)
  );
  const [results, setResults] = useState<(boolean | null)[]>(() =>
    new Array(questions.length).fill(null)
  );

  const scoreCount = results.filter((r) => r === true).length;

  function chooseOption(qIdx: number, optIdx: number, isCorrect: boolean) {
    setSelectedOptions((prev) => {
      const next = [...prev];
      next[qIdx] = optIdx;
      return next;
    });
    setResults((prev) => {
      if (prev[qIdx] !== null) return prev;
      const next = [...prev];
      next[qIdx] = isCorrect;
      return next;
    });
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
        const pickedCorrect =
          picked !== null ? q.options[picked]?.correct === true : false;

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
                    onClick={() => chooseOption(idx, oIdx, opt.correct)}
                  >
                    <InlineText parts={opt.label} />
                  </button>
                );
              })}
            </div>
            <div className="quiz-feedback">
              {hasAnswered
                ? pickedCorrect
                  ? `Correct — ${q.explanation}`
                  : `Not quite — ${q.explanation}`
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
          &lt;- Prev
        </button>
        <button
          className="btn-primary-dark"
          type="button"
          disabled={currentIdx === questions.length - 1}
          onClick={() =>
            setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
          }
        >
          Next -&gt;
        </button>
      </div>
    </div>
  );
}
