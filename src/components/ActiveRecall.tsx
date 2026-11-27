"use client";

import { useState } from "react";

interface ActiveRecallProps {
  question: string;
  answer: string;
  examRef?: string;
}

export function ActiveRecall({ question, answer, examRef }: ActiveRecallProps) {
  const [revealed, setRevealed] = useState(false);

  /* Transform fill-in-the-blank gaps */
  const renderQuestion = (text: string) => {
    const parts = text.split(/(_{3,})/);
    return parts.map((part, i) => {
      if (/^_{3,}$/.test(part)) {
        return (
          <span
            key={i}
            className="inline-block border-b-2 border-current mx-1 min-w-[80px] text-center opacity-50"
            style={{ letterSpacing: "2px" }}
          >
            {"__________"}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  /* Theme-aware answer box styles using soft editorial contrast */
  const answerBoxClass = "bg-teal-50/70 text-slate-900 dark:bg-[#121215] dark:text-zinc-100";
  const answerLabelClass = "text-teal-800 dark:text-emerald-400 font-sans";
  const answerTextClass = "text-slate-900 dark:text-zinc-100 font-sans font-medium";
  const examRefClass = "text-slate-600 border-teal-200/80 dark:text-zinc-400 dark:border-zinc-800";

  return (
    <div
      className={`active-recall-new transition-all duration-300 ease-in-out ${
        revealed ? "ring-1 ring-teal-500/40 dark:ring-emerald-500/35" : ""
      }`}
    >
      <button
        className="active-recall-new__trigger focus-ring"
        onClick={() => setRevealed(!revealed)}
        aria-expanded={revealed}
      >
        <div className="active-recall-new__question">
          {renderQuestion(question)}
        </div>
        <span
          className={`active-recall-new__indicator transition-all duration-300 ease-in-out ${
            revealed ? "rotate-90" : ""
          }`}
          aria-hidden="true"
        >
          {revealed ? "▼" : "▶"}
        </span>
      </button>

      {revealed && (
        <div className={`active-recall-new__answer transition-all duration-300 ease-in-out ${answerBoxClass}`}>
          <div className={`active-recall-new__answer-label ${answerLabelClass}`}>
            ▸ Klucz odpowiedzi
          </div>
          <p className={`active-recall-new__answer-text ${answerTextClass}`}>{answer}</p>
          {examRef && (
            <div className={`active-recall-new__examref ${examRefClass}`}>
              Źródło: {examRef}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
