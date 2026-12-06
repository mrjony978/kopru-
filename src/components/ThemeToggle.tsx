"use client";

import { useSyncExternalStore } from "react";

const THEME_EVENT = "kopru-theme-change";

function subscribe(listener: () => void): () => void {
  window.addEventListener(THEME_EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(THEME_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): "light" | "dark" {
  return "light";
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("kopru-theme", next);
    } catch {
      // Saqlanmasa ham rang o'zgaradi.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button type="button" className="header-link" onClick={toggle} aria-label="Rejimni almashtirish">
      {theme === "dark" ? "Oddiy rejim" : "Neon rejim"}
    </button>
  );
}
