"use client";

import { useState } from "react";
import { quizQuestions } from "@/data/content";
import { updateProgress } from "@/lib/progress";

export default function QuizPlayer() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = quizQuestions.length;
  const question = quizQuestions[current];
  const answered = selected !== null;

  function choose(index: number) {
    if (answered) return;
    setSelected(index);
    if (index === question.answer) setScore((value) => value + 1);
  }

  function next() {
    if (current + 1 < total) {
      setCurrent((value) => value + 1);
      setSelected(null);
      return;
    }

    updateProgress((progress) => ({
      ...progress,
      quizAttempts: progress.quizAttempts + 1,
      quizBest: Math.max(progress.quizBest, score),
    }));
    setFinished(true);
  }

  function restart() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    return (
      <div className="card stack empty-state">
        <p className="eyebrow">Natija</p>
        <h2 className="section-title">
          {score} / {total}
        </h2>
        <p className="lead">
          {score === total
            ? "Ajoyib, barcha savollarga to'g'ri javob berdingiz."
            : "Tushuntirishlarni qayta o'qib, yana urinib ko'ring."}
        </p>
        <div>
          <button type="button" className="btn" onClick={restart}>
            Qaytadan urinish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="stack-xl">
      <div className="stack">
        <div className="row-between">
          <span className="stat-label">
            Savol {current + 1} / {total}
          </span>
          <span className="stat-label">Ball: {score}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(current / total) * 100}%` }} />
        </div>
      </div>

      <h2 className="question">{question.question}</h2>

      <ul className="choices">
        {question.options.map((option, index) => {
          const isCorrect = index === question.answer;
          const isChosen = index === selected;

          let className = "choice";
          if (answered && isCorrect) className += " choice-correct";
          else if (answered && isChosen) className += " choice-wrong";

          return (
            <li key={option}>
              <button type="button" className={className} onClick={() => choose(index)} disabled={answered}>
                {option}
              </button>
            </li>
          );
        })}
      </ul>

      {answered && (
        <div className="card stack">
          <p className={selected === question.answer ? "verdict verdict-good" : "verdict verdict-bad"}>
            {selected === question.answer ? "To'g'ri!" : "Noto'g'ri."}
          </p>
          <p className="body-text">{question.explanation}</p>
          <div>
            <button type="button" className="btn" onClick={next}>
              {current + 1 < total ? "Keyingi savol" : "Natijani ko'rish"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
