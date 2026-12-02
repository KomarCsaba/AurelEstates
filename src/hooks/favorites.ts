"use client";
import { useSyncExternalStore } from "react";
const key = "aurel-favorites-v1";
function snapshot() {
  try {
    return localStorage.getItem(key) || "[]";
  } catch {
    return "[]";
  }
}
function subscribe(fn: () => void) {
  window.addEventListener("storage", fn);
  window.addEventListener("favorites", fn);
  return () => {
    window.removeEventListener("storage", fn);
    window.removeEventListener("favorites", fn);
  };
}
export function useFavorites() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  let saved: string[] = [];
  try {
    const data: unknown = JSON.parse(raw);
    if (Array.isArray(data))
      saved = data.filter((item): item is string => typeof item === "string");
  } catch {}
  function toggle(id: string) {
    try {
      localStorage.setItem(
        key,
        JSON.stringify(
          saved.includes(id)
            ? saved.filter((item) => item !== id)
            : [...saved, id],
        ),
      );
      window.dispatchEvent(new Event("favorites"));
    } catch {}
  }
  return { saved, toggle };
}
