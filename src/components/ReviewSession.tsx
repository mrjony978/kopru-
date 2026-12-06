"use client";

import { useState } from "react";
import SpeakButton from "@/components/SpeakButton";
import { flashcards } from "@/data/content";
import { isDue, scheduleCard, updateProgress, useProgress } from "@/lib/progress";

type Phase = "start" | "review" | "done";

export default function ReviewSession() {
  const progress = useProgress();
  const [phase, setPhase] = useState<Phase>("start");
  const [queue, setQueue] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knownCount, setKnownCount] = useState(0);
  const [missedCount, setMissedCount] = useState(0);
  const [nothingDue, setNothingDue] = useState(false);

  const learned = flashcards.filter((card) => progress.cards[card.tr]?.box === 3).length;

  function start() {
    const now = Date.now();
    const due = flashcards.filter((card) => isDue(progress.cards[card.tr], now)).map((card) => card.tr);

    if (due.length === 0) {
      setNothingDue(true);
      return;
    }

    setNothingDue(false);
    setQueue(due);
    setIndex(0);
    setFlipped(false);
    setKnownCount(0);
    setMissedCount(0);
    setPhase("review");
  }

  function answer(correct: boolean) {
    const tr = queue[index];
    const now = Date.now();

    updateProgress((current) => ({
      ...current,
      cards: { ...current.cards, [tr]: scheduleCard(current.cards[tr], correct, now) },
    }));

    // Noto'g'ri javob bergan so'z sessiya oxirida yana chiqadi.
    const nextQueue = correct ? queue : [...queue, tr];
    setQueue(nextQueue);
    setFlipped(false);

    if (correct) setKnownCount((n) => n + 1);
    else setMissedCount((n) => n + 1);

    if (index + 1 >= nextQueue.length) setPhase("done");
    else setIndex(index + 1);
  }

  if (phase === "start") {
    return (
      <div className="card stack">
        <p className="lead">Bilganingiz so'zlar kamroq, bilmaganingiz so'zlar tez-tez takrorlanadi.</p>
        <p className="muted">
          O'zlashtirilgan so'zlar: <strong>{learned} / {flashcards.length}</strong>
        </p>
        {nothingDue && <p className="notice">Hozir takrorlash kerak bo'lgan so'z yo'q. Keyinroq qaytib keling.</p>}
        <div>
          <button type="button" className="btn" onClick={start}>
            Takrorni boshlash
          </button>
        </div>
      </div>
    );
  }

  if (phase === "review") {
    const card = flashcards.find((item) => item.tr === queue[index]);
    if (!card) return null;

    const total = queue.length;

    return (
      <div className="stack-xl">
        <div className="stack">
          <div className="row-between">
            <span className="stat-label">
              {index + 1} / {total}
            </span>
            <button type="button" className="link-button" onClick={() => setPhase("done")}>
              Sessiyani tugatish
            </button>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(index / total) * 100}%` }} />
          </div>
        </div>

        <button
          type="button"
          className="flashcard"
          onClick={() => setFlipped((value) => !value)}
          aria-label="Kartochkani aylantirish"
        >
          {flipped ? (
            <>
              <span className="flash-meaning">{card.uz}</span>
              <span className="example-tr">{card.example}</span>
              <span className="example-uz">{card.exampleUz}</span>
            </>
          ) : (
            <>
              <span className="flash-word">{card.tr}</span>
              <span className="flash-hint">Tarjimasini ko'rish uchun bosing</span>
            </>
          )}
        </button>

        <div className="row-wrap">
          <SpeakButton text={card.tr} />
        </div>

        <div className="grid-2">
          <button type="button" className="btn btn-bad" disabled={!flipped} onClick={() => answer(false)}>
            Bilmadim
          </button>
          <button type="button" className="btn btn-good" disabled={!flipped} onClick={() => answer(true)}>
            Bildim
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card stack empty-state">
      <p className="eyebrow">Sessiya yakunlandi</p>
      <p className="stats-line">
        Bildingiz: <strong>{knownCount}</strong> · Qayta ko'rildi: <strong>{missedCount}</strong>
      </p>
      <div>
        <button type="button" className="btn" onClick={() => setPhase("start")}>
          Yana takrorlash
        </button>
      </div>
    </div>
  );
}
