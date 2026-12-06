"use client";

import { useState } from "react";
import { speakTurkish } from "@/lib/speech";

export default function SpeakButton({ text, label = "Tinglash" }: { text: string; label?: string }) {
  const [note, setNote] = useState<string | null>(null);

  function speak() {
    const ok = speakTurkish(text);
    setNote(ok ? null : "Bu brauzerda ovoz ishlamaydi.");
  }

  return (
    <span className="speak">
      <button type="button" className="speak-btn" onClick={speak} aria-label={`${text} so'zini tinglash`}>
        🔊 {label}
      </button>
      {note && <span className="muted">{note}</span>}
    </span>
  );
}
