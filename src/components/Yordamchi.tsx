"use client";

import { useState, type FormEvent } from "react";

type Message = { role: "user" | "assistant"; content: string };

export default function Yordamchi() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/yordamchi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-8) }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setError(data.error ?? "Xatolik yuz berdi. Keyinroq urinib ko'ring.");
      } else {
        const reply = data.reply;
        setMessages((current) => [...current, { role: "assistant", content: reply }]);
      }
    } catch {
      setError("Xatolik yuz berdi. Keyinroq urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="yordamchi">
      {open && (
        <section className="yordamchi-panel" aria-label="Turk tili yordamchisi">
          <header className="yordamchi-head">
            <div>
              <p className="yordamchi-title">Yordamchi</p>
              <p className="yordamchi-sub">Turk tili savollariga o'zbekcha javob</p>
            </div>
            <button type="button" className="link-button" onClick={() => setOpen(false)}>
              Yopish
            </button>
          </header>

          <div className="yordamchi-log" aria-live="polite">
            {messages.length === 0 && (
              <p className="muted">Masalan: "-sa va -se qachon ishlatiladi?"</p>
            )}
            {messages.map((message, index) => (
              <div
                key={index}
                className={message.role === "user" ? "bubble bubble-user" : "bubble bubble-bot"}
              >
                {message.content}
              </div>
            ))}
            {loading && <div className="bubble bubble-bot">Javob tayyorlanmoqda...</div>}
            {error && <p className="notice">{error}</p>}
          </div>

          <form className="yordamchi-form" onSubmit={send}>
            <input
              className="input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={600}
              placeholder="Savolingizni yozing"
              aria-label="Savol"
              disabled={loading}
            />
            <button type="submit" className="btn" disabled={loading || !input.trim()}>
              Yuborish
            </button>
          </form>

          <p className="muted yordamchi-note">
            AI xato qilishi mumkin. Muhim qoidalarni darslik bilan tekshiring.
          </p>
        </section>
      )}

      <button
        type="button"
        className="yordamchi-fab"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
      >
        {open ? "Yopish" : "Savol bering"}
      </button>
    </div>
  );
}
