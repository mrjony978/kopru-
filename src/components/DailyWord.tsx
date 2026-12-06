"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import SpeakButton from "@/components/SpeakButton";
import { flashcards } from "@/data/content";

const subscribeNothing = () => () => {};
// Kun raqami faqat brauzerda hisoblanadi, shuning uchun server va mijoz farqlanmaydi.
const getDayNumber = (): number | null => Math.floor(Date.now() / 86_400_000);
const getServerDayNumber = (): number | null => null;

export default function DailyWord() {
  const day = useSyncExternalStore(subscribeNothing, getDayNumber, getServerDayNumber);

  if (day === null) {
    return <div className="card daily-placeholder" aria-hidden="true" />;
  }

  const card = flashcards[day % flashcards.length];

  return (
    <article className="card stack">
      <p className="eyebrow">Har kuni yangi so'z</p>
      <p className="flash-word">{card.tr}</p>
      <p className="flash-meaning">{card.uz}</p>
      <div className="stack">
        <p className="example-tr">{card.example}</p>
        <p className="example-uz">{card.exampleUz}</p>
      </div>
      <div className="row-wrap">
        <SpeakButton text={card.tr} />
        <Link href="/takror" className="btn btn-ghost">
          Takrorlashga o'tish
        </Link>
      </div>
    </article>
  );
}
