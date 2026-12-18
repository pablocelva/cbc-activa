export type ActivityCategory = {
  id: string;
  label: string;
};

export type CatalogActivity = {
  id: string;
  title: string;
  categoryId: string;
  categoryLabel: string;
};

export const ACTIVITY_CATEGORIES: readonly ActivityCategory[] = [
  { id: "cognicion-aprendizaje", label: "Cognición y aprendizaje" },
  { id: "bienestar-emocional", label: "Bienestar emocional" },
  { id: "movilidad-funcionalidad", label: "Movilidad y funcionalidad" },
  { id: "habitos-autocuidado", label: "Hábitos y autocuidado" },
  { id: "vinculos-participacion", label: "Vínculos y participación" },
  { id: "autonomia-proyecto-vital", label: "Autonomía y proyecto vital" },
];

export const ACTIVITIES_CATALOG: readonly CatalogActivity[] = [
  // Cognición y aprendizaje
  {
    id: "recuerdos-con-significado",
    title: "Recuerdos con significado",
    categoryId: "cognicion-aprendizaje",
    categoryLabel: "Cognición y aprendizaje",
  },
  {
    id: "desafio-de-estrategia",
    title: "Desafío de estrategia",
    categoryId: "cognicion-aprendizaje",
    categoryLabel: "Cognición y aprendizaje",
  },
  {
    id: "lecturas-que-conectan",
    title: "Lecturas que conectan",
    categoryId: "cognicion-aprendizaje",
    categoryLabel: "Cognición y aprendizaje",
  },
  {
    id: "aprendo-algo-nuevo",
    title: "Aprendo algo nuevo",
    categoryId: "cognicion-aprendizaje",
    categoryLabel: "Cognición y aprendizaje",
  },

  // Bienestar emocional
  {
    id: "como-me-siento-hoy",
    title: "¿Cómo me siento hoy?",
    categoryId: "bienestar-emocional",
    categoryLabel: "Bienestar emocional",
  },
  {
    id: "pequenos-momentos-de-bienestar",
    title: "Pequeños momentos de bienestar",
    categoryId: "bienestar-emocional",
    categoryLabel: "Bienestar emocional",
  },
  {
    id: "mi-momento-de-calma",
    title: "Mi momento de calma",
    categoryId: "bienestar-emocional",
    categoryLabel: "Bienestar emocional",
  },
  {
    id: "expreso-lo-que-siento",
    title: "Expreso lo que siento",
    categoryId: "bienestar-emocional",
    categoryLabel: "Bienestar emocional",
  },

  // Movilidad y funcionalidad
  {
    id: "caminatas-con-proposito",
    title: "Caminatas con propósito",
    categoryId: "movilidad-funcionalidad",
    categoryLabel: "Movilidad y funcionalidad",
  },
  {
    id: "movimiento-a-mi-ritmo",
    title: "Movimiento a mi ritmo",
    categoryId: "movilidad-funcionalidad",
    categoryLabel: "Movilidad y funcionalidad",
  },
  {
    id: "redescubro-mi-barrio",
    title: "Redescubro mi barrio",
    categoryId: "movilidad-funcionalidad",
    categoryLabel: "Movilidad y funcionalidad",
  },
  {
    id: "mi-vida-cotidiana-activa",
    title: "Mi vida cotidiana activa",
    categoryId: "movilidad-funcionalidad",
    categoryLabel: "Movilidad y funcionalidad",
  },

  // Hábitos y autocuidado
  {
    id: "aprendo-a-descansar",
    title: "Aprendo a descansar",
    categoryId: "habitos-autocuidado",
    categoryLabel: "Hábitos y autocuidado",
  },
  {
    id: "organizo-mi-semana",
    title: "Organizo mi semana",
    categoryId: "habitos-autocuidado",
    categoryLabel: "Hábitos y autocuidado",
  },
  {
    id: "mis-habitos-de-autocuidado",
    title: "Mis hábitos de autocuidado",
    categoryId: "habitos-autocuidado",
    categoryLabel: "Hábitos y autocuidado",
  },
  {
    id: "cuido-mi-salud-preventivamente",
    title: "Cuido mi salud preventivamente",
    categoryId: "habitos-autocuidado",
    categoryLabel: "Hábitos y autocuidado",
  },

  // Vínculos y participación
  {
    id: "encuentro-entre-aguas",
    title: "Encuentro Entre Aguas",
    categoryId: "vinculos-participacion",
    categoryLabel: "Vínculos y participación",
  },
  {
    id: "saberes-entre-generaciones",
    title: "Saberes entre generaciones",
    categoryId: "vinculos-participacion",
    categoryLabel: "Vínculos y participación",
  },
  {
    id: "mi-mapa-de-vinculos",
    title: "Mi mapa de vínculos",
    categoryId: "vinculos-participacion",
    categoryLabel: "Vínculos y participación",
  },
  {
    id: "participo-donde-quiero",
    title: "Participo donde quiero",
    categoryId: "vinculos-participacion",
    categoryLabel: "Vínculos y participación",
  },

  // Autonomía y proyecto vital
  {
    id: "mi-historia-continua",
    title: "Mi historia continúa",
    categoryId: "autonomia-proyecto-vital",
    categoryLabel: "Autonomía y proyecto vital",
  },
  {
    id: "reconozco-mis-fortalezas",
    title: "Reconozco mis fortalezas",
    categoryId: "autonomia-proyecto-vital",
    categoryLabel: "Autonomía y proyecto vital",
  },
  {
    id: "construyo-mi-proximo-proyecto",
    title: "Construyo mi próximo proyecto",
    categoryId: "autonomia-proyecto-vital",
    categoryLabel: "Autonomía y proyecto vital",
  },
  {
    id: "nunca-dejo-de-aprender",
    title: "Nunca dejo de aprender",
    categoryId: "autonomia-proyecto-vital",
    categoryLabel: "Autonomía y proyecto vital",
  },
];

export function filterActivitiesByCategory(
  categoryId: string
): CatalogActivity[] {
  if (!categoryId || categoryId === "all") {
    return [...ACTIVITIES_CATALOG];
  }
  return ACTIVITIES_CATALOG.filter((item) => item.categoryId === categoryId);
}
