"use client";

import { flashcards, lessons, quizQuestions } from "@/data/content";
import { useProgress } from "@/lib/progress";

export default function ProgressSummary() {
  const progress = useProgress();

  const completedLessons = lessons.filter((lesson) => progress.completed.includes(lesson.slug)).length;
  const learnedWords = flashcards.filter((card) => progress.cards[card.tr]?.box === 3).length;

  const stats = [
    { label: "Tugatilgan darslar", value: `${completedLessons} / ${lessons.length}` },
    { label: "O'zlashtirilgan so'zlar", value: `${learnedWords} / ${flashcards.length}` },
    {
      label: "Eng yaxshi test natijasi",
      value: progress.quizAttempts > 0 ? `${progress.quizBest} / ${quizQuestions.length}` : "—",
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat) => (
        <div key={stat.label} className="card stat">
          <p className="stat-value">{stat.value}</p>
          <p className="stat-label">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
