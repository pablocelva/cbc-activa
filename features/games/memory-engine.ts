export type MemoryThemeItem = {
  pairId: string;
  label: string;
  symbol: string;
};

export type MemoryCard = MemoryThemeItem & {
  id: string;
  matched: boolean;
};

export type MemoryGameState = {
  cards: MemoryCard[];
  flippedIds: string[];
  moves: number;
  isMismatch: boolean;
  lastMatchedLabel: string | null;
};

const COAST_THEMES: readonly MemoryThemeItem[] = [
  { pairId: "portada", label: "La Portada", symbol: "🪨" },
  { pairId: "pelicano", label: "Pelícano", symbol: "🦤" },
  { pairId: "ola", label: "Ola del Pacífico", symbol: "🌊" },
  { pairId: "barco", label: "Barco pesquero", symbol: "⛵" },
  { pairId: "atardecer", label: "Atardecer nortino", symbol: "🌅" },
  { pairId: "concha", label: "Concha marina", symbol: "🐚" },
];

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createMemoryState(
  pairsCount: number,
  rng: () => number = Math.random
): MemoryGameState {
  const clamped = Math.max(2, Math.min(pairsCount, COAST_THEMES.length));
  const selected = COAST_THEMES.slice(0, clamped);
  const deck: MemoryCard[] = selected.flatMap((theme) => [
    { ...theme, id: `${theme.pairId}-a`, matched: false },
    { ...theme, id: `${theme.pairId}-b`, matched: false },
  ]);

  return {
    cards: shuffle(deck, rng),
    flippedIds: [],
    moves: 0,
    isMismatch: false,
    lastMatchedLabel: null,
  };
}

export function flipMemoryCard(
  state: MemoryGameState,
  cardId: string
): MemoryGameState {
  if (state.isMismatch) return state;
  if (state.flippedIds.includes(cardId)) return state;

  const target = state.cards.find((card) => card.id === cardId);
  if (!target || target.matched) return state;

  if (state.flippedIds.length === 0) {
    return {
      ...state,
      flippedIds: [cardId],
      lastMatchedLabel: null,
    };
  }

  const firstId = state.flippedIds[0];
  const firstCard = state.cards.find((card) => card.id === firstId);
  if (!firstCard) return state;

  if (firstCard.pairId === target.pairId) {
    return {
      cards: state.cards.map((card) =>
        card.id === firstId || card.id === cardId
          ? { ...card, matched: true }
          : card
      ),
      flippedIds: [],
      moves: state.moves + 1,
      isMismatch: false,
      lastMatchedLabel: target.label,
    };
  }

  return {
    ...state,
    flippedIds: [firstId, cardId],
    moves: state.moves + 1,
    isMismatch: true,
    lastMatchedLabel: null,
  };
}

export function resolveMemoryMismatch(state: MemoryGameState): MemoryGameState {
  if (!state.isMismatch) return state;
  return {
    ...state,
    flippedIds: [],
    isMismatch: false,
  };
}

export function isMemoryGameWon(state: MemoryGameState): boolean {
  return state.cards.length > 0 && state.cards.every((card) => card.matched);
}
