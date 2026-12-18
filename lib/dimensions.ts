export type WellbeingDimension = {
  id: string;
  order: number;
  name: string;
  shortDescription: string;
};

/**
 * Set oficial según `docs/product/prompt maestro.txt` (sección 9).
 * Conservar denominación y orden mientras esté activo.
 */
export const DIMENSIONS_PROMPT_MAESTRO: readonly WellbeingDimension[] = [
  {
    id: "bienestar-cerebral",
    order: 1,
    name: "Bienestar cerebral",
    shortDescription:
      "Estimulación cognitiva, aprendizaje continuo, memoria y curiosidad activa.",
  },
  {
    id: "salud-mental",
    order: 2,
    name: "Salud mental",
    shortDescription:
      "Reconocimiento emocional, calma, manejo del estrés y cuidado afectivo.",
  },
  {
    id: "bienestar-fisico",
    order: 3,
    name: "Bienestar físico",
    shortDescription:
      "Movimiento a tu ritmo, movilidad, descanso reparador y hábitos saludables.",
  },
  {
    id: "actividades-vida-diaria",
    order: 4,
    name: "Actividades de la vida diaria",
    shortDescription:
      "Organización cotidiana, rutinas con sentido e independencia funcional.",
  },
  {
    id: "bienestar-espiritual",
    order: 5,
    name: "Bienestar espiritual",
    shortDescription:
      "Propósito, valores personales, conexión interior y sentido de vida.",
  },
  {
    id: "autonomia-proyecto-vital",
    order: 6,
    name: "Autonomía y proyecto vital",
    shortDescription:
      "Toma de decisiones propias, historia personal, fortalezas y nuevos proyectos.",
  },
];

/**
 * Set alternativo según `docs/product/manual-web.txt` (sección 06–07).
 * Se mantiene disponible hasta confirmación definitiva del equipo.
 */
export const DIMENSIONS_MANUAL_WEB: readonly WellbeingDimension[] = [
  {
    id: "cognicion-aprendizaje",
    order: 1,
    name: "Cognición y aprendizaje",
    shortDescription:
      "Recuerdos con significado, estrategia, lectura y nuevos aprendizajes.",
  },
  {
    id: "bienestar-emocional",
    order: 2,
    name: "Bienestar emocional",
    shortDescription:
      "Expresión emocional, momentos de calma y bienestar cotidiano.",
  },
  {
    id: "movilidad-funcionalidad",
    order: 3,
    name: "Movilidad y funcionalidad",
    shortDescription:
      "Caminatas con propósito, movimiento a tu ritmo y vida cotidiana activa.",
  },
  {
    id: "habitos-autocuidado",
    order: 4,
    name: "Hábitos y autocuidado",
    shortDescription:
      "Descanso, organización semanal, autocuidado y prevención.",
  },
  {
    id: "vinculos-participacion",
    order: 5,
    name: "Vínculos y participación",
    shortDescription:
      "Encuentros comunitarios, intercambio intergeneracional y redes de apoyo.",
  },
  {
    id: "autonomia-proyecto-vital",
    order: 6,
    name: "Autonomía y proyecto vital",
    shortDescription:
      "Historia de vida, fortalezas personales y construcción de próximos proyectos.",
  },
];

/**
 * Grupo activo en toda la aplicación.
 * Cambiar esta única línea si el equipo confirma el set de `manual-web.txt`
 * antes de grabar datos reales en Supabase.
 */
export const ACTIVE_DIMENSIONS: readonly WellbeingDimension[] =
  DIMENSIONS_PROMPT_MAESTRO;
