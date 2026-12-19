export type ConnectionsDifficulty = "calma" | "desafio" | "experto";

export type ConnectionsDifficultyOption = {
  id: ConnectionsDifficulty;
  label: string;
  groupsCount: 2 | 3 | 4;
};

export const CONNECTIONS_DIFFICULTIES: readonly ConnectionsDifficultyOption[] = [
  { id: "calma", label: "Calma (2 grupos)", groupsCount: 2 },
  { id: "desafio", label: "Desafío (3 grupos)", groupsCount: 3 },
  { id: "experto", label: "Experto (4 grupos)", groupsCount: 4 },
] as const;

export type ConnectionGroup = {
  id: string;
  title: string;
  hint: string;
  words: readonly [string, string, string, string];
};

export type ConnectionItem = {
  id: string;
  label: string;
  groupId: string;
};

export type ConnectionsFeedback = "idle" | "matched" | "almost" | "mismatch";

export type ConnectionsGameState = {
  difficulty: ConnectionsDifficulty;
  groups: readonly ConnectionGroup[];
  items: ConnectionItem[];
  selectedIds: string[];
  solvedGroupIds: string[];
  attempts: number;
  feedback: ConnectionsFeedback;
  lastSolvedGroupTitle: string | null;
};

const ALL_GROUPS: readonly ConnectionGroup[] = [
  {
    id: "antofagasta",
    title: "Lugares de Antofagasta",
    hint: "Espacios conocidos de nuestra ciudad.",
    words: ["La Portada", "Plaza Colón", "Balneario Municipal", "Muelle Histórico"],
  },
  {
    id: "mar-cocina",
    title: "Sabores de la costa",
    hint: "Productos tradicionales del mar nortino.",
    words: ["Congrio", "Reineta", "Machas", "Ostiones"],
  },
  {
    id: "bienestar",
    title: "Hábitos de bienestar",
    hint: "Acciones cotidianas que cuidan cuerpo y mente.",
    words: ["Caminar", "Hidratarse", "Leer", "Descansar"],
  },
  {
    id: "memoria-norte",
    title: "Oficios e historia del norte",
    hint: "Palabras ligadas a la identidad laboral de la región.",
    words: ["Pampino", "Pescador", "Artesano", "Ferroviario"],
  },
];

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createConnectionsState(
  difficulty: ConnectionsDifficulty,
  rng: () => number = Math.random
): ConnectionsGameState {
  const option =
    CONNECTIONS_DIFFICULTIES.find((d) => d.id === difficulty) ??
    CONNECTIONS_DIFFICULTIES[1];

  const groups = ALL_GROUPS.slice(0, option.groupsCount);
  const items: ConnectionItem[] = groups.flatMap((group) =>
    group.words.map((word, index) => ({
      id: `${group.id}-${index}`,
      label: word,
      groupId: group.id,
    }))
  );

  return {
    difficulty,
    groups,
    items: shuffle(items, rng),
    selectedIds: [],
    solvedGroupIds: [],
    attempts: 0,
    feedback: "idle",
    lastSolvedGroupTitle: null,
  };
}

export function isConnectionsGameWon(state: ConnectionsGameState): boolean {
  return (
    state.groups.length > 0 &&
    state.solvedGroupIds.length >= state.groups.length
  );
}

export function toggleConnectionItem(
  state: ConnectionsGameState,
  itemId: string
): ConnectionsGameState {
  const item = state.items.find((i) => i.id === itemId);
  if (!item || state.solvedGroupIds.includes(item.groupId)) return state;

  if (state.selectedIds.includes(itemId)) {
    return {
      ...state,
      selectedIds: state.selectedIds.filter((id) => id !== itemId),
      feedback: "idle",
    };
  }

  if (state.selectedIds.length >= 4) return state;

  return {
    ...state,
    selectedIds: [...state.selectedIds, itemId],
    feedback: "idle",
  };
}

export function clearConnectionSelection(
  state: ConnectionsGameState
): ConnectionsGameState {
  if (state.selectedIds.length === 0) return state;
  return {
    ...state,
    selectedIds: [],
    feedback: "idle",
  };
}

export function submitConnectionGroup(
  state: ConnectionsGameState
): ConnectionsGameState {
  if (state.selectedIds.length !== 4) return state;

  const selectedItems = state.selectedIds
    .map((id) => state.items.find((i) => i.id === id))
    .filter((i): i is ConnectionItem => Boolean(i));

  if (selectedItems.length !== 4) return state;

  const counts = new Map<string, number>();
  for (const item of selectedItems) {
    counts.set(item.groupId, (counts.get(item.groupId) ?? 0) + 1);
  }

  const maxCount = Math.max(...counts.values());

  if (maxCount === 4) {
    const matchedGroupId = selectedItems[0].groupId;
    const matchedGroup = state.groups.find((g) => g.id === matchedGroupId);
    return {
      ...state,
      selectedIds: [],
      solvedGroupIds: [...state.solvedGroupIds, matchedGroupId],
      attempts: state.attempts + 1,
      feedback: "matched",
      lastSolvedGroupTitle: matchedGroup?.title ?? null,
    };
  }

  return {
    ...state,
    attempts: state.attempts + 1,
    feedback: maxCount === 3 ? "almost" : "mismatch",
  };
}
