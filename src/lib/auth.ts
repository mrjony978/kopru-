import { useSyncExternalStore } from "react";

export type AuthUser = { id: string; email: string | null };

let user: AuthUser | null = null;
const listeners = new Set<() => void>();

export function setAuthUser(next: AuthUser | null): void {
  user = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): AuthUser | null {
  return user;
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

export function useAuthUser(): AuthUser | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
