"use client";

import { useEffect, useSyncExternalStore } from "react";

type FontScale = "sm" | "md" | "lg";

const STORAGE_KEY = "cbc-font-scale";
const CHANGE_EVENT = "cbc-font-scale-change";

const OPTIONS: readonly { value: FontScale; short: string; label: string }[] = [
  { value: "sm", short: "A-", label: "Tamaño de texto normal (16 px)" },
  { value: "md", short: "A", label: "Tamaño de texto estándar (18 px)" },
  { value: "lg", short: "A+", label: "Tamaño de texto grande (20 px)" },
];

function isFontScale(value: string | null): value is FontScale {
  return value === "sm" || value === "md" || value === "lg";
}

function getSnapshot(): FontScale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isFontScale(stored) ? stored : "md";
  } catch {
    return "md";
  }
}

function getServerSnapshot(): FontScale {
  return "md";
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function applyScale(scale: FontScale) {
  if (scale === "md") {
    delete document.documentElement.dataset.fontScale;
  } else {
    document.documentElement.dataset.fontScale = scale;
  }
}

export function FontSizeControl({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const scale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    applyScale(scale);
  }, [scale]);

  function selectScale(next: FontScale) {
    applyScale(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignora si el navegador bloquea localStorage (modo privado).
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  const wrapperClass =
    tone === "dark"
      ? "inline-flex items-center rounded-lg border border-sidebar-border bg-sidebar-hover p-0.5"
      : "inline-flex items-center rounded-lg border border-border bg-surface-muted p-0.5";

  return (
    <div role="group" aria-label="Tamaño de texto" className={wrapperClass}>
      {OPTIONS.map((option) => {
        const active = scale === option.value;
        const activeClass =
          tone === "dark"
            ? "bg-brand text-white"
            : "bg-brand text-white";
        const idleClass =
          tone === "dark"
            ? "text-brand-soft hover:bg-sidebar hover:text-white"
            : "text-ink hover:bg-surface-card";

        return (
          <button
            key={option.value}
            type="button"
            aria-label={option.label}
            aria-pressed={active}
            onClick={() => selectScale(option.value)}
            className={[
              "min-h-9 min-w-9 rounded-md px-2 text-xs font-bold transition-colors",
              active ? activeClass : idleClass,
            ].join(" ")}
          >
            {option.short}
          </button>
        );
      })}
    </div>
  );
}
