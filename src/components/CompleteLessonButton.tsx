"use client";

import { updateProgress, useProgress } from "@/lib/progress";

export default function CompleteLessonButton({ slug }: { slug: string }) {
  const progress = useProgress();
  const done = progress.completed.includes(slug);

  function toggle() {
    updateProgress((current) => ({
      ...current,
      completed: done
        ? current.completed.filter((item) => item !== slug)
        : [...current.completed, slug],
    }));
  }

  return (
    <div className="stack">
      <button type="button" className={done ? "btn btn-good" : "btn"} onClick={toggle} aria-pressed={done}>
        {done ? "✓ Dars tugatildi" : "Darsni tugatdim"}
      </button>
      <p className="muted">
        {done
          ? "Yo'l xaritasida belgilandi. Bekor qilish uchun yana bosing."
          : "Tugatgandan keyin dars yo'l xaritasida belgilanadi."}
      </p>
    </div>
  );
}
