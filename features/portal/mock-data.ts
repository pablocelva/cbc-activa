/** Datos 100% ficticios para el prototipo navegable (Etapa 1A). */
export const MOCK_PARTICIPANT = {
  fullName: "Elena Morales (ejemplo)",
  preferredName: "Elena",
  commune: "Antofagasta",
  planName: "Plan Básico (prototipo)",
  cycleDay: 28,
  cycleTotalDays: 90,
  nextReviewDay: 30,
  consentStatus: "Otorgado (ejemplo)",
  consentDate: "20 de noviembre de 2026",
  nextActivity: {
    title: "Recuerdos con significado",
    schedule: "Jueves · 10:30 hrs (sugerido)",
    dimension: "Bienestar cerebral",
  },
  nextFollowUp: "Martes 22 de diciembre · 11:00 hrs",
} as const;

export const MOCK_GOALS = [
  {
    id: "goal-1",
    title: "Retomar la lectura de 15 minutos tres veces por semana",
    dimension: "Bienestar cerebral",
    status: "En desarrollo" as const,
    baseline: "1 vez por semana al inicio del ciclo",
    expected: "3 veces por semana al día 60",
  },
  {
    id: "goal-2",
    title: "Realizar una caminata suave por la costanera los sábados",
    dimension: "Bienestar físico",
    status: "En desarrollo" as const,
    baseline: "Caminatas ocasionales",
    expected: "4 caminatas al mes",
  },
  {
    id: "goal-3",
    title: "Participar en una jornada de Encuentro Entre Aguas",
    dimension: "Autonomía y proyecto vital",
    status: "Pendiente" as const,
    baseline: "Sin participación previa",
    expected: "Asistir a 1 encuentro en verano 2027",
  },
] as const;

export const MOCK_DIMENSION_NOTES: Record<string, string> = {
  "bienestar-cerebral": "Me entusiasma leer y probar juegos nuevos sin apuro.",
  "salud-mental": "Busco mantener momentos de calma al final de la tarde.",
  "bienestar-fisico": "Disfruto caminar en la mañana cuando no hace tanto sol.",
  "actividades-vida-diaria": "Organizo mis compras y recetas con calma.",
  "bienestar-espiritual": "Valoro compartir conversaciones con sentido.",
  "autonomia-proyecto-vital": "Quiero escribir un pequeño cuaderno de recuerdos para mis nietos.",
};

export const LIFE_PROJECT_SECTIONS = [
  { id: "historia", title: "Mi historia", placeholder: "Un momento importante de mi recorrido..." },
  { id: "recuerdos", title: "Mis recuerdos", placeholder: "Un recuerdo que siempre me saca una sonrisa..." },
  { id: "fortalezas", title: "Mis fortalezas", placeholder: "Lo que las personas valoran de mí..." },
  { id: "disfruto", title: "Lo que disfruto", placeholder: "Actividades, música, comidas o lugares..." },
  { id: "aprender", title: "Lo que quiero aprender", placeholder: "Algo nuevo que me da curiosidad..." },
  { id: "personas", title: "Las personas importantes para mí", placeholder: "Familia, amistades o vecinos significativos..." },
  { id: "proyectos", title: "Mis proyectos", placeholder: "Una idea que me gustaría concretar..." },
  { id: "suenos", title: "Mis sueños", placeholder: "Un deseo para esta etapa..." },
  { id: "logros", title: "Mis logros", placeholder: "Algo de lo que me siento orgullosa/o..." },
  { id: "reflexiones", title: "Mis reflexiones", placeholder: "Pensamientos libres para guardar..." },
] as const;

export const MOCK_POINTS_LEDGER = [
  { sessionId: "demo-1", label: "Memorias de nuestra costa (partida ganada)", points: 10 },
  { sessionId: "demo-2", label: "Memorias de nuestra costa (partida completada)", points: 5 },
  { sessionId: "demo-3", label: "Memorias de nuestra costa (partida ganada)", points: 10 },
  { sessionId: "demo-4", label: "Memorias de nuestra costa (partida ganada)", points: 10 },
];

export const MOCK_REWARDS = [
  { id: "rew-1", title: "Diploma digital de constancia", points: 100, status: "Ejemplo de canje" },
  { id: "rew-2", title: "Cuaderno impreso Mi Proyecto de Vida", points: 200, status: "Ejemplo de canje" },
  { id: "rew-3", title: "Invitación prioritaria a taller comunitario", points: 150, status: "Ejemplo de canje" },
] as const;

export const MOCK_RECENT_ACTIVITIES = [
  { id: "act-1", date: "17 dic", title: "Lecturas que conectan", note: "20 minutos en la mañana" },
  { id: "act-2", date: "15 dic", title: "Memorias de nuestra costa", note: "Partida completada con calma" },
  { id: "act-3", date: "13 dic", title: "Caminatas con propósito", note: "Paseo breve junto al mar" },
] as const;
