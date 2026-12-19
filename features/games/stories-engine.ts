export type StoriesDifficulty = "calma" | "desafio" | "experto";

export type StoriesDifficultyOption = {
  id: StoriesDifficulty;
  label: string;
  stepsCount: 4 | 5 | 6;
};

export const STORIES_DIFFICULTIES: readonly StoriesDifficultyOption[] = [
  { id: "calma", label: "Calma (4 pasos)", stepsCount: 4 },
  { id: "desafio", label: "Desafío (5 pasos)", stepsCount: 5 },
  { id: "experto", label: "Experto (6 pasos)", stepsCount: 6 },
] as const;

export type StoryStep = {
  id: string;
  text: string;
  correctOrder: number;
};

export type StoryScenario = {
  id: string;
  title: string;
  intro: string;
  steps: readonly StoryStep[];
};

export type StoriesFeedback = "idle" | "partial" | "won";

export type StoriesGameState = {
  difficulty: StoriesDifficulty;
  title: string;
  intro: string;
  steps: StoryStep[];
  attempts: number;
  hintsUsed: number;
  correctPositions: number;
  feedback: StoriesFeedback;
};

const STORY_SCENARIOS: Record<StoriesDifficulty, StoryScenario> = {
  calma: {
    id: "caleta",
    title: "Una mañana en la caleta",
    intro: "Ordena estos cuatro momentos de una salida tranquila junto al mar.",
    steps: [
      {
        id: "c1",
        correctOrder: 1,
        text: "Tomar un abrigo liviano y una botella de agua antes de salir de casa.",
      },
      {
        id: "c2",
        correctOrder: 2,
        text: "Caminar por la costanera saludando a los vecinos y observando a los pelícanos.",
      },
      {
        id: "c3",
        correctOrder: 3,
        text: "Elegir reineta fresca en la caleta conversando con los pescadores.",
      },
      {
        id: "c4",
        correctOrder: 4,
        text: "Regresar a casa con calma para preparar el almuerzo en familia.",
      },
    ],
  },
  desafio: {
    id: "once",
    title: "Preparar la once en familia",
    intro: "Devuelve su orden natural a estos cinco pasos de una tarde compartida.",
    steps: [
      {
        id: "d1",
        correctOrder: 1,
        text: "Revisar qué ingredientes hay en la despensa y anotar lo que falta.",
      },
      {
        id: "d2",
        correctOrder: 2,
        text: "Ir a la panadería del barrio a comprar marraquetas recién horneadas.",
      },
      {
        id: "d3",
        correctOrder: 3,
        text: "Poner la tetera al fuego y preparar la mesa con tazas y servilletas.",
      },
      {
        id: "d4",
        correctOrder: 4,
        text: "Servir el té caliente y compartir anécdotas alrededor de la mesa.",
      },
      {
        id: "d5",
        correctOrder: 5,
        text: "Recoger juntos las tazas y despedirse acordando la próxima visita.",
      },
    ],
  },
  experto: {
    id: "paseo",
    title: "Un paseo por el centro y la costanera",
    intro: "Ordena los seis momentos de una jornada completa por Antofagasta.",
    steps: [
      {
        id: "e1",
        correctOrder: 1,
        text: "Desayunar con tranquilidad y revisar la lista de pendientes del día.",
      },
      {
        id: "e2",
        correctOrder: 2,
        text: "Llegar a Plaza Colón para disfrutar la sombra y la brisa de la mañana.",
      },
      {
        id: "e3",
        correctOrder: 3,
        text: "Pasar por el mercado central a elegir frutas de la estación.",
      },
      {
        id: "e4",
        correctOrder: 4,
        text: "Hacer una pausa para hidratarse y descansar unos minutos en un banco.",
      },
      {
        id: "e5",
        correctOrder: 5,
        text: "Caminar hacia el Muelle Histórico para mirar el atardecer sobre el Pacífico.",
      },
      {
        id: "e6",
        correctOrder: 6,
        text: "Volver a casa y anotar el mejor recuerdo del paseo en el cuaderno personal.",
      },
    ],
  },
};

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function countCorrect(steps: readonly StoryStep[]): number {
  return steps.filter((step, idx) => step.correctOrder === idx + 1).length;
}

export function createStoriesState(
  difficulty: StoriesDifficulty,
  rng: () => number = Math.random
): StoriesGameState {
  const scenario = STORY_SCENARIOS[difficulty];
  let mixed = shuffle(scenario.steps, rng);

  // Garantizar que nunca parta ya resuelto
  if (countCorrect(mixed) === mixed.length && mixed.length > 1) {
    mixed = [...mixed.slice(1), mixed[0]];
  }

  return {
    difficulty,
    title: scenario.title,
    intro: scenario.intro,
    steps: mixed,
    attempts: 0,
    hintsUsed: 0,
    correctPositions: 0,
    feedback: "idle",
  };
}

export function isStoriesGameWon(state: StoriesGameState): boolean {
  return state.feedback === "won";
}

export function moveStoryStep(
  state: StoriesGameState,
  index: number,
  direction: "up" | "down"
): StoriesGameState {
  if (isStoriesGameWon(state)) return state;
  const targetIndex = direction === "up" ? index - 1 : index + 1;
  if (
    index < 0 ||
    index >= state.steps.length ||
    targetIndex < 0 ||
    targetIndex >= state.steps.length
  ) {
    return state;
  }

  const nextSteps = [...state.steps];
  [nextSteps[index], nextSteps[targetIndex]] = [
    nextSteps[targetIndex],
    nextSteps[index],
  ];

  return {
    ...state,
    steps: nextSteps,
    feedback: "idle",
  };
}

export function applyStoryHint(state: StoriesGameState): StoriesGameState {
  if (isStoriesGameWon(state)) return state;

  // Buscar la primera posición que aún no tiene su paso correcto
  const misplacedIndex = state.steps.findIndex(
    (step, idx) => step.correctOrder !== idx + 1
  );
  if (misplacedIndex === -1) return state;

  const expectedOrder = misplacedIndex + 1;
  const sourceIndex = state.steps.findIndex(
    (step) => step.correctOrder === expectedOrder
  );
  if (sourceIndex === -1) return state;

  const nextSteps = [...state.steps];
  [nextSteps[misplacedIndex], nextSteps[sourceIndex]] = [
    nextSteps[sourceIndex],
    nextSteps[misplacedIndex],
  ];

  return {
    ...state,
    steps: nextSteps,
    hintsUsed: state.hintsUsed + 1,
    feedback: "idle",
  };
}

export function checkStoryOrder(state: StoriesGameState): StoriesGameState {
  if (isStoriesGameWon(state)) return state;
  const correctPositions = countCorrect(state.steps);
  const won = correctPositions === state.steps.length;

  return {
    ...state,
    attempts: state.attempts + 1,
    correctPositions,
    feedback: won ? "won" : "partial",
  };
}
