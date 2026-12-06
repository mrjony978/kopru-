"use client";

import Link from "next/link";
import { lessons } from "@/data/content";
import { useProgress } from "@/lib/progress";

export default function LessonPath() {
  const progress = useProgress();
  const currentIndex = lessons.findIndex((lesson) => !progress.completed.includes(lesson.slug));

  return (
    <ol className="path">
      {lessons.map((lesson, index) => {
        const done = progress.completed.includes(lesson.slug);
        const current = index === currentIndex;
        const stateClass = done ? "path-done" : current ? "path-current" : "";

        return (
          <li key={lesson.slug} className={`path-step ${stateClass}`}>
            <span className="path-node" aria-hidden="true">
              {done ? "✓" : index + 1}
            </span>
            <Link href={`/darslar/${lesson.slug}`} className="card card-link path-card">
              <p className="eyebrow">{done ? "Tugatilgan" : current ? "Keyingi dars" : `${index + 1}-bosqich`}</p>
              <h2 className="card-title">{lesson.title}</h2>
              <p className="muted">{lesson.summary}</p>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
