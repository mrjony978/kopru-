"use client";

import { useState, type FormEvent } from "react";
import { useAuthUser } from "@/lib/auth";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

type Mode = "login" | "signup";

function translateError(message: string): string {
  if (message.includes("Invalid login")) return "Email yoki parol noto'g'ri.";
  if (message.includes("already registered")) return "Bu email allaqachon ro'yxatdan o'tgan.";
  if (message.includes("Password should be")) return "Parol kamida 6 ta belgidan iborat bo'lsin.";
  return "Xatolik yuz berdi. Qayta urinib ko'ring.";
}

export default function AuthForm() {
  const user = useAuthUser();
  const configured = isSupabaseConfigured();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "ok"; text: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;

    setBusy(true);
    setMessage(null);

    const result =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    setBusy(false);

    if (result.error) {
      setMessage({ kind: "error", text: translateError(result.error.message) });
      return;
    }

    if (mode === "signup" && !result.data.session) {
      setMessage({
        kind: "ok",
        text: "Tasdiqlash xati emailingizga yuborildi. Havolani bosib, keyin kiring.",
      });
    }
  }

  async function signOut() {
    const supabase = getSupabase();
    await supabase?.auth.signOut();
  }

  if (user) {
    return (
      <div className="card stack">
        <p className="eyebrow">Hisob</p>
        <p className="card-title">{user.email}</p>
        <p className="muted">Progressingiz bulutda saqlanmoqda.</p>
        <div>
          <button type="button" className="btn btn-ghost" onClick={signOut}>
            Chiqish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="stack-xl">
      {!configured && (
        <div className="card stack">
          <p className="notice">Hisob tizimi hali ulanmagan.</p>
          <p className="muted">
            Forma ko'rinishi shu. Ro'yxatdan o'tish ishlashi uchun Supabase kalitlari kerak. Ular sozlanganda tugma faollashadi.
          </p>
        </div>
      )}

      <div className="segment">
        <button
          type="button"
          className={mode === "login" ? "btn" : "btn btn-ghost"}
          onClick={() => setMode("login")}
          aria-pressed={mode === "login"}
        >
          Kirish
        </button>
        <button
          type="button"
          className={mode === "signup" ? "btn" : "btn btn-ghost"}
          onClick={() => setMode("signup")}
          aria-pressed={mode === "signup"}
        >
          Ro'yxatdan o'tish
        </button>
      </div>

      <form className="card stack" onSubmit={submit}>
        <label className="field">
          <span>Email</span>
          <input
            className="input"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />
        </label>
        <label className="field">
          <span>Parol</span>
          <input
            className="input"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
          />
        </label>

        {message && <p className={message.kind === "error" ? "notice" : "verdict verdict-good"}>{message.text}</p>}

        <div>
          <button type="submit" className="btn" disabled={busy || !configured}>
            {busy ? "Kuting..." : mode === "login" ? "Kirish" : "Hisob ochish"}
          </button>
        </div>
      </form>
    </div>
  );
}
