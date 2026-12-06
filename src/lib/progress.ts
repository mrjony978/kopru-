import { useSyncExternalStore } from "react";

export type CardState = { box: 1 | 2 | 3; due: number };

export type Progress = {
  completed: string[];
  cards: Record<string, CardState>;
  quizBest: number;
  quizAttempts: number;
};

const STORAGE_KEY = "kopru-progress-v1";
const DAY_MS = 24 * 60 * 60 * 1000;
const EMPTY: Progress = { completed: [], cards: {}, quizBest: 0, quizAttempts: 0 };

// Leitner tizimi: to'g'ri javobda so'z keyingi quti (takrorlash oralig'i uzayadi),
// noto'g'ri javobda 1-qutiga qaytadi.
const BOX_DELAY_DAYS: Record<1 | 2 | 3, number> = { 1: 0, 2: 1, 3: 3 };

let cache: Progress | null = null;
let saveHandler: ((progress: Progress) => void) | null = null;
const listeners = new Set<() => void>();

function normalize(data: Partial<Progress>): Progress {
  return { ...EMPTY, ...data };
}

function readStorage(): Progress {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    return normalize(JSON.parse(raw) as Partial<Progress>);
  } catch {
    return EMPTY;
  }
}

function persist(progress: Progress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Xotira to'lgan yoki taqiqlangan bo'lsa ham sayt ishlashda davom etadi.
  }
}

function emit(): void {
  listeners.forEach((listener) => listener());
}

function getSnapshot(): Progress {
  if (cache === null) cache = readStorage();
  return cache;
}

function getServerSnapshot(): Progress {
  return EMPTY;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function getCurrentProgress(): Progress {
  return getSnapshot();
}

// Hisob tizimi ulanganda bulutdan kelgan ma'lumotni shu yerga qo'yadi (qayta saqlamaydi).
export function replaceProgress(next: Progress): void {
  cache = normalize(next);
  persist(cache);
  emit();
}

// Hisob bo'lsa, har bir o'zgarish bulutga yuborilishi uchun shu funksiya chaqiriladi.
export function setSaveHandler(handler: ((progress: Progress) => void) | null): void {
  saveHandler = handler;
}

export function updateProgress(change: (current: Progress) => Progress): void {
  const next = change(getSnapshot());
  cache = next;
  persist(next);
  saveHandler?.(next);
  emit();
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function isDue(card: CardState | undefined, now: number): boolean {
  return !card || card.due <= now;
}

export function scheduleCard(current: CardState | undefined, correct: boolean, now: number): CardState {
  if (!correct) return { box: 1, due: now };
  const box = Math.min((current?.box ?? 1) + 1, 3) as 1 | 2 | 3;
  return { box, due: now + BOX_DELAY_DAYS[box] * DAY_MS };
}
