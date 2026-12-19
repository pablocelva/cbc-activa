import { MOCK_POINTS_LEDGER, MOCK_RECENT_ACTIVITIES } from "./mock-data";

export const DEMO_STORAGE_KEY = "cbc:demo-portal:v1";
export const DEMO_POINTS_COMPLETION = 5;
export const DEMO_POINTS_WIN_BONUS = 5;

export type DemoPointsEntry = {
  sessionId: string;
  label: string;
  points: number;
};

export type DemoActivityEntry = {
  id: string;
  date: string;
  title: string;
  note: string;
};

export type DemoPortalState = {
  ledger: DemoPointsEntry[];
  recentActivities: DemoActivityEntry[];
  lifeProjectNotes: Record<string, string>;
};

export type DemoGameCompletionInput = {
  sessionId: string;
  gameTitle: string;
  difficultyLabel: string;
  won: boolean;
  dateLabel?: string;
};

const DEFAULT_LIFE_PROJECT_NOTES: Record<string, string> = {
  historia:
    "Nací y crecí en el norte. Me encanta caminar cerca del mar y compartir mate en la tarde.",
  fortalezas: "Paciencia, buena memoria para las recetas y ganas de aprender.",
};

export function createDefaultDemoState(): DemoPortalState {
  return {
    ledger: MOCK_POINTS_LEDGER.map((item) => ({ ...item })),
    recentActivities: MOCK_RECENT_ACTIVITIES.map((item) => ({ ...item })),
    lifeProjectNotes: { ...DEFAULT_LIFE_PROJECT_NOTES },
  };
}

export function getDemoTotalPoints(
  ledger: readonly DemoPointsEntry[]
): number {
  return ledger.reduce((sum, item) => sum + item.points, 0);
}

export function recordDemoGameCompletion(
  state: DemoPortalState,
  input: DemoGameCompletionInput
): { state: DemoPortalState; awarded: number } {
  const alreadyRecorded = state.ledger.some(
    (entry) => entry.sessionId === input.sessionId
  );
  if (alreadyRecorded) {
    return { state, awarded: 0 };
  }

  const awarded =
    DEMO_POINTS_COMPLETION + (input.won ? DEMO_POINTS_WIN_BONUS : 0);

  const nextEntry: DemoPointsEntry = {
    sessionId: input.sessionId,
    label: `${input.gameTitle} (${input.won ? "partida ganada" : "partida completada"})`,
    points: awarded,
  };

  const nextActivity: DemoActivityEntry = {
    id: `game-${input.sessionId}`,
    date: input.dateLabel ?? "Hoy",
    title: input.gameTitle,
    note: `${input.difficultyLabel} · +${awarded} pts`,
  };

  return {
    awarded,
    state: {
      ...state,
      ledger: [nextEntry, ...state.ledger],
      recentActivities: [nextActivity, ...state.recentActivities].slice(0, 12),
    },
  };
}

export function saveDemoLifeProjectNotes(
  state: DemoPortalState,
  notes: Record<string, string>
): DemoPortalState {
  return {
    ...state,
    lifeProjectNotes: { ...notes },
  };
}

function isPointsEntry(value: unknown): value is DemoPointsEntry {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.sessionId === "string" &&
    typeof item.label === "string" &&
    typeof item.points === "number"
  );
}

function isActivityEntry(value: unknown): value is DemoActivityEntry {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.date === "string" &&
    typeof item.title === "string" &&
    typeof item.note === "string"
  );
}

export function parseDemoState(raw: string | null): DemoPortalState {
  if (!raw) return createDefaultDemoState();

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return createDefaultDemoState();
    }

    const record = parsed as Record<string, unknown>;
    if (
      !Array.isArray(record.ledger) ||
      !Array.isArray(record.recentActivities) ||
      !record.lifeProjectNotes ||
      typeof record.lifeProjectNotes !== "object"
    ) {
      return createDefaultDemoState();
    }

    const ledger = record.ledger.filter(isPointsEntry);
    const recentActivities = record.recentActivities.filter(isActivityEntry);
    const rawNotes = record.lifeProjectNotes as Record<string, unknown>;
    const lifeProjectNotes: Record<string, string> = {};

    for (const [key, value] of Object.entries(rawNotes)) {
      if (typeof value === "string") {
        lifeProjectNotes[key] = value;
      }
    }

    return {
      ledger,
      recentActivities,
      lifeProjectNotes,
    };
  } catch {
    return createDefaultDemoState();
  }
}
