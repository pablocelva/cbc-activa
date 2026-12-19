"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  DEMO_STORAGE_KEY,
  createDefaultDemoState,
  parseDemoState,
  recordDemoGameCompletion,
  saveDemoLifeProjectNotes,
  type DemoGameCompletionInput,
  type DemoPortalState,
} from "../demo-store";

const DEMO_CHANGE_EVENT = "cbc:demo-portal-change";
const SERVER_SNAPSHOT: DemoPortalState = createDefaultDemoState();

let cachedRaw: string | null = null;
let cachedSnapshot: DemoPortalState = SERVER_SNAPSHOT;

function getClientSnapshot(): DemoPortalState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedSnapshot = parseDemoState(raw);
    }
    return cachedSnapshot;
  } catch {
    return SERVER_SNAPSHOT;
  }
}

function getServerSnapshot(): DemoPortalState {
  return SERVER_SNAPSHOT;
}

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(DEMO_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(DEMO_CHANGE_EVENT, onStoreChange);
  };
}

function writeStoredState(next: DemoPortalState): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(DEMO_STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedSnapshot = next;
    window.dispatchEvent(new Event(DEMO_CHANGE_EVENT));
  } catch {
    // Silenciar errores de cuota o modo privado sin romper la UI.
  }
}

/**
 * Persistencia local de prototipo (Etapa 1A) para `Mi CBC`.
 * Usa `useSyncExternalStore` para hidratación SSR segura y sincronización instantánea.
 */
export function useDemoPortal() {
  const state = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const recordGameCompletion = useCallback(
    (input: DemoGameCompletionInput): number => {
      const current = getClientSnapshot();
      const result = recordDemoGameCompletion(current, input);
      if (result.awarded > 0) {
        writeStoredState(result.state);
      }
      return result.awarded;
    },
    []
  );

  const saveLifeProject = useCallback((notes: Record<string, string>) => {
    const current = getClientSnapshot();
    const next = saveDemoLifeProjectNotes(current, notes);
    writeStoredState(next);
  }, []);

  const resetDemo = useCallback(() => {
    const defaults = createDefaultDemoState();
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(DEMO_STORAGE_KEY);
        cachedRaw = null;
        cachedSnapshot = defaults;
        window.dispatchEvent(new Event(DEMO_CHANGE_EVENT));
      } catch {
        // Ignorar en entornos restringidos.
      }
    }
  }, []);

  return {
    state,
    recordGameCompletion,
    saveLifeProject,
    resetDemo,
  };
}
