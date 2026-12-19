export type WordsDifficulty = "calma" | "desafio" | "experto";

export type WordsDifficultyOption = {
  id: WordsDifficulty;
  label: string;
  roundsCount: 3 | 4 | 5;
};

export const WORDS_DIFFICULTIES: readonly WordsDifficultyOption[] = [
  { id: "calma", label: "Calma (3 palabras)", roundsCount: 3 },
  { id: "desafio", label: "Desafío (4 palabras)", roundsCount: 4 },
  { id: "experto", label: "Experto (5 palabras)", roundsCount: 5 },
] as const;

export type WordRound = {
  id: string;
  answer: string;
  clue: string;
  category: string;
};

export type LetterTile = {
  id: string;
  letter: string;
};

export type WordsFeedback = "idle" | "correct" | "incorrect";

export type WordsGameState = {
  difficulty: WordsDifficulty;
  rounds: readonly WordRound[];
  currentRoundIndex: number;
  completedRounds: number;
  tiles: LetterTile[];
  selectedTileIds: string[];
  attempts: number;
  hintsUsed: number;
  feedback: WordsFeedback;
  lastSolvedWord: string | null;
};

const WORD_BANK: Record<WordsDifficulty, readonly WordRound[]> = {
  calma: [
    {
      id: "playa",
      answer: "PLAYA",
      clue: "Orilla de arena donde rompemos el calor frente al mar.",
      category: "Costa",
    },
    {
      id: "pampa",
      answer: "PAMPA",
      clue: "Extensa planicie del norte ligada a la historia salitrera.",
      category: "Territorio",
    },
    {
      id: "caleta",
      answer: "CALETA",
      clue: "Pequeño puerto donde los pescadores traen la pesca del día.",
      category: "Costa",
    },
  ],
  desafio: [
    {
      id: "portada",
      answer: "PORTADA",
      clue: "Arco natural de roca frente al mar, símbolo de Antofagasta.",
      category: "Lugar emblemático",
    },
    {
      id: "salitre",
      answer: "SALITRE",
      clue: "Mineral blanco que marcó la historia y memoria del norte.",
      category: "Historia",
    },
    {
      id: "desierto",
      answer: "DESIERTO",
      clue: "Paisaje árido de cielos limpios que rodea nuestra región.",
      category: "Territorio",
    },
    {
      id: "garua",
      answer: "NEBLINA",
      clue: "Manto suave de humedad que baja por los cerros en la mañana.",
      category: "Clima",
    },
  ],
  experto: [
    {
      id: "costanera",
      answer: "COSTANERA",
      clue: "Paseo peatonal junto al Pacífico ideal para caminar y conversar.",
      category: "Ciudad",
    },
    {
      id: "camanchaca",
      answer: "CAMANCHACA",
      clue: "Niebla costera espesa que avanza desde el océano hacia los cerros.",
      category: "Clima nortino",
    },
    {
      id: "altiplano",
      answer: "ALTIPLANO",
      clue: "Meseta de gran altura en la cordillera del norte grande.",
      category: "Geografía",
    },
    {
      id: "terramar",
      answer: "MEJILLONES",
      clue: "Bahía vecina famosa por sus aguas tranquilas y aves marinas.",
      category: "Región",
    },
    {
      id: "patrimonio",
      answer: "PATRIMONIO",
      clue: "Herencia cultural, oficios y recuerdos que transmitimos a otros.",
      category: "Legado",
    },
  ],
};

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildTilesForWord(
  round: WordRound,
  rng: () => number
): LetterTile[] {
  const raw = round.answer.split("").map((letter, idx) => ({
    id: `${round.id}-${idx}`,
    letter,
  }));
  const shuffled = shuffle(raw, rng);

  // Evitar entregar la palabra ya ordenada cuando hay más de una letra distinta
  const formed = shuffled.map((t) => t.letter).join("");
  if (formed === round.answer && shuffled.length > 1) {
    return [...shuffled.slice(1), shuffled[0]];
  }
  return shuffled;
}

export function createWordsState(
  difficulty: WordsDifficulty,
  rng: () => number = Math.random
): WordsGameState {
  const rounds = WORD_BANK[difficulty];
  return {
    difficulty,
    rounds,
    currentRoundIndex: 0,
    completedRounds: 0,
    tiles: buildTilesForWord(rounds[0], rng),
    selectedTileIds: [],
    attempts: 0,
    hintsUsed: 0,
    feedback: "idle",
    lastSolvedWord: null,
  };
}

export function isWordsGameWon(state: WordsGameState): boolean {
  return state.rounds.length > 0 && state.completedRounds >= state.rounds.length;
}

export function selectLetterTile(
  state: WordsGameState,
  tileId: string
): WordsGameState {
  if (isWordsGameWon(state)) return state;
  if (state.selectedTileIds.includes(tileId)) return state;
  if (!state.tiles.some((tile) => tile.id === tileId)) return state;

  return {
    ...state,
    selectedTileIds: [...state.selectedTileIds, tileId],
    feedback: "idle",
  };
}

export function removeLastLetter(state: WordsGameState): WordsGameState {
  if (state.selectedTileIds.length === 0) return state;
  return {
    ...state,
    selectedTileIds: state.selectedTileIds.slice(0, -1),
    feedback: "idle",
  };
}

export function clearSelectedLetters(state: WordsGameState): WordsGameState {
  if (state.selectedTileIds.length === 0) return state;
  return {
    ...state,
    selectedTileIds: [],
    feedback: "idle",
  };
}

export function revealWordHint(state: WordsGameState): WordsGameState {
  if (isWordsGameWon(state)) return state;
  const round = state.rounds[state.currentRoundIndex];
  if (!round) return state;

  // Conservar el prefijo ya correcto y revelar la siguiente letra esperada
  const correctPrefixIds: string[] = [];
  for (let i = 0; i < state.selectedTileIds.length; i += 1) {
    const id = state.selectedTileIds[i];
    const tile = state.tiles.find((t) => t.id === id);
    if (tile && tile.letter === round.answer[i]) {
      correctPrefixIds.push(id);
    } else {
      break;
    }
  }

  const nextIndex = correctPrefixIds.length;
  if (nextIndex >= round.answer.length) return state;

  const neededLetter = round.answer[nextIndex];
  const candidate = state.tiles.find(
    (tile) =>
      tile.letter === neededLetter && !correctPrefixIds.includes(tile.id)
  );
  if (!candidate) return state;

  return {
    ...state,
    selectedTileIds: [...correctPrefixIds, candidate.id],
    hintsUsed: state.hintsUsed + 1,
    feedback: "idle",
  };
}

export function submitWordAttempt(
  state: WordsGameState,
  rng: () => number = Math.random
): WordsGameState {
  if (isWordsGameWon(state)) return state;
  const round = state.rounds[state.currentRoundIndex];
  if (!round || state.selectedTileIds.length < round.answer.length) {
    return state;
  }

  const formed = state.selectedTileIds
    .map((id) => state.tiles.find((t) => t.id === id)?.letter ?? "")
    .join("");

  if (formed !== round.answer) {
    return {
      ...state,
      attempts: state.attempts + 1,
      feedback: "incorrect",
    };
  }

  const nextCompleted = state.completedRounds + 1;
  const nextIndex = state.currentRoundIndex + 1;
  const hasNextRound = nextIndex < state.rounds.length;

  return {
    ...state,
    completedRounds: nextCompleted,
    currentRoundIndex: hasNextRound ? nextIndex : state.currentRoundIndex,
    tiles: hasNextRound
      ? buildTilesForWord(state.rounds[nextIndex], rng)
      : state.tiles,
    selectedTileIds: [],
    attempts: state.attempts + 1,
    feedback: "correct",
    lastSolvedWord: round.answer,
  };
}
