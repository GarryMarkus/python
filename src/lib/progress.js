"use client";

import { useSyncExternalStore } from "react";

const changeEvent = "studyhub-progress";
const memory = new Map();

function subscribe(sync) {
  window.addEventListener(changeEvent, sync);
  window.addEventListener("storage", sync);
  return () => {
    window.removeEventListener(changeEvent, sync);
    window.removeEventListener("storage", sync);
  };
}

function read(key) {
  if (memory.has(key)) return memory.get(key);
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveProgress(key, value) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
    memory.delete(key);
  } catch {
    // Keep the current tab usable when storage is blocked or full.
    memory.set(key, value);
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function useProgress(key) {
  return useSyncExternalStore(subscribe, () => read(key), () => null);
}

export function setChecked(id, value) {
  saveProgress(`studyhub-check-${id}`, String(value));
}

export function useChecklist(ids) {
  // A primitive snapshot stays stable until a task actually changes.
  const snapshot = useSyncExternalStore(
    subscribe,
    () => ids.map((id) => read(`studyhub-check-${id}`) === "true" ? "1" : "0").join(""),
    () => ""
  );
  return new Set(ids.filter((_, index) => snapshot[index] === "1"));
}
