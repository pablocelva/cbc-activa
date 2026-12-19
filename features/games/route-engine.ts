export type RouteDifficulty = "calma" | "desafio" | "experto";

export type RouteDifficultyOption = {
  id: RouteDifficulty;
  label: string;
  stopsCount: 3 | 4 | 5;
};

export const ROUTE_DIFFICULTIES: readonly RouteDifficultyOption[] = [
  { id: "calma", label: "Calma (3 paradas)", stopsCount: 3 },
  { id: "desafio", label: "Desafío (4 paradas)", stopsCount: 4 },
  { id: "experto", label: "Experto (5 paradas)", stopsCount: 5 },
] as const;

export type RouteStop = {
  id: string;
  name: string;
  clue: string;
  correctOrder: number;
};

export type RouteScenario = {
  id: string;
  title: string;
  startingPoint: string;
  stops: readonly RouteStop[];
};

export type RouteFeedback = "idle" | "incorrect" | "won";

export type RouteGameState = {
  difficulty: RouteDifficulty;
  title: string;
  startingPoint: string;
  stops: RouteStop[];
  selectedIds: string[];
  attempts: number;
  feedback: RouteFeedback;
  feedbackMessage: string | null;
};

const ROUTE_SCENARIOS: Record<RouteDifficulty, RouteScenario> = {
  calma: {
    id: "barrio",
    title: "Mañana tranquila en el barrio",
    startingPoint: "Sales desde tu casa a las 9:30 hrs.",
    stops: [
      {
        id: "b1",
        name: "Consultorio",
        clue: "Primero retiras tu receta médica.",
        correctOrder: 1,
      },
      {
        id: "b2",
        name: "Farmacia",
        clue: "Con la receta en mano, pasas a buscar los medicamentos.",
        correctOrder: 2,
      },
      {
        id: "b3",
        name: "Panadería",
        clue: "Al final compras el pan recién horneado para que llegue tibio a casa.",
        correctOrder: 3,
      },
    ],
  },
  desafio: {
    id: "tramites",
    title: "Recorrido de trámites y descanso",
    startingPoint: "Partes la mañana con cuatro paradas en el sector centro.",
    stops: [
      {
        id: "t1",
        name: "Banco",
        clue: "Abre temprano: conviene retirar efectivo al inicio del recorrido.",
        correctOrder: 1,
      },
      {
        id: "t2",
        name: "Mercado Central",
        clue: "Usas el efectivo para comprar verduras y frutas frescas.",
        correctOrder: 2,
      },
      {
        id: "t3",
        name: "Café de la plaza",
        clue: "Después del mercado, haces una pausa para tomar agua y descansar.",
        correctOrder: 3,
      },
      {
        id: "t4",
        name: "Paradero de regreso",
        clue: "Con todo listo y descansado, tomas locomoción de vuelta a casa.",
        correctOrder: 4,
      },
    ],
  },
  experto: {
    id: "antofagasta",
    title: "Jornada completa por Antofagasta",
    startingPoint: "Organiza cinco momentos desde la mañana hasta el atardecer.",
    stops: [
      {
        id: "a1",
        name: "Biblioteca regional",
        clue: "Devuelves el libro prestado antes de que cierre el turno de mañana.",
        correctOrder: 1,
      },
      {
        id: "a2",
        name: "Plaza Colón",
        clue: "Al salir de la biblioteca, te encuentras allí con una amistad.",
        correctOrder: 2,
      },
      {
        id: "a3",
        name: "Taller comunitario CBC",
        clue: "Juntos asisten a la actividad de bienestar de mediodía.",
        correctOrder: 3,
      },
      {
        id: "a4",
        name: "Almuerzo junto al mar",
        clue: "Terminado el taller, almuerzan con vista a la costa.",
        correctOrder: 4,
      },
      {
        id: "a5",
        name: "Caminata por la Costanera",
        clue: "Para cerrar la tarde, disfrutan una caminata suave al atardecer.",
        correctOrder: 5,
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

export function createRouteState(
  difficulty: RouteDifficulty,
  rng: () => number = Math.random
): RouteGameState {
  const scenario = ROUTE_SCENARIOS[difficulty];
  let mixed = shuffle(scenario.stops, rng);

  if (
    mixed.every((s, idx) => s.correctOrder === idx + 1) &&
    mixed.length > 1
  ) {
    mixed = [...mixed.slice(1), mixed[0]];
  }

  return {
    difficulty,
    title: scenario.title,
    startingPoint: scenario.startingPoint,
    stops: mixed,
    selectedIds: [],
    attempts: 0,
    feedback: "idle",
    feedbackMessage: null,
  };
}

export function isRouteGameWon(state: RouteGameState): boolean {
  return state.feedback === "won";
}

export function toggleRouteStop(
  state: RouteGameState,
  stopId: string
): RouteGameState {
  if (isRouteGameWon(state)) return state;
  if (!state.stops.some((stop) => stop.id === stopId)) return state;

  if (state.selectedIds.includes(stopId)) {
    return {
      ...state,
      selectedIds: state.selectedIds.filter((id) => id !== stopId),
      feedback: "idle",
      feedbackMessage: null,
    };
  }

  return {
    ...state,
    selectedIds: [...state.selectedIds, stopId],
    feedback: "idle",
    feedbackMessage: null,
  };
}

export function removeLastRouteStop(state: RouteGameState): RouteGameState {
  if (state.selectedIds.length === 0 || isRouteGameWon(state)) return state;
  return {
    ...state,
    selectedIds: state.selectedIds.slice(0, -1),
    feedback: "idle",
    feedbackMessage: null,
  };
}

export function clearRouteSelection(state: RouteGameState): RouteGameState {
  if (state.selectedIds.length === 0 || isRouteGameWon(state)) return state;
  return {
    ...state,
    selectedIds: [],
    feedback: "idle",
    feedbackMessage: null,
  };
}

export function submitRoutePlan(state: RouteGameState): RouteGameState {
  if (isRouteGameWon(state)) return state;
  if (state.selectedIds.length !== state.stops.length) return state;

  const chosen = state.selectedIds
    .map((id) => state.stops.find((s) => s.id === id))
    .filter((s): s is RouteStop => Boolean(s));

  const firstMismatchIndex = chosen.findIndex(
    (stop, idx) => stop.correctOrder !== idx + 1
  );

  if (firstMismatchIndex === -1) {
    return {
      ...state,
      attempts: state.attempts + 1,
      feedback: "won",
      feedbackMessage: "¡Recorrido impecable! Todas las paradas siguen un orden lógico.",
    };
  }

  const expectedStop = state.stops.find(
    (stop) => stop.correctOrder === firstMismatchIndex + 1
  );

  return {
    ...state,
    attempts: state.attempts + 1,
    feedback: "incorrect",
    feedbackMessage: expectedStop
      ? `Revisa el paso ${firstMismatchIndex + 1}: conviene incluir "${expectedStop.name}" antes.`
      : "Revisa el orden de las paradas según las pistas.",
  };
}
