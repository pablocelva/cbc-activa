export type GameCatalogItem = {
  id: string;
  title: string;
  symbol: string;
  description: string;
  focus: string;
  available: boolean;
  href?: string;
};

/** Los 7 juegos oficiales definidos en `docs/product/prompt maestro.txt` (sección 12). */
export const GAMES_CATALOG: readonly GameCatalogItem[] = [
  {
    id: "memorias-de-nuestra-costa",
    title: "Memorias de nuestra costa",
    symbol: "🌊",
    description:
      "Encuentra los pares de imágenes inspiradas en la costa de Antofagasta a tu propio ritmo.",
    focus: "Memoria visual y atención",
    available: true,
    href: "/mi-cbc/ludoteca/memorias-de-nuestra-costa",
  },
  {
    id: "encuentra-las-diferencias",
    title: "Encuentra las diferencias",
    symbol: "🔍",
    description:
      "Observa dos escenas cotidianas y descubre los pequeños detalles que cambian.",
    focus: "Atención selectiva",
    available: false,
  },
  {
    id: "historias-desordenadas",
    title: "Historias desordenadas",
    symbol: "📖",
    description:
      "Ordena breves relatos paso a paso para devolverles su secuencia natural.",
    focus: "Secuenciación y lenguaje",
    available: true,
    href: "/mi-cbc/ludoteca/historias-desordenadas",
  },
  {
    id: "palabras-del-norte",
    title: "Palabras del norte",
    symbol: "🔤",
    description:
      "Explora vocabulario, lugares y expresiones del norte grande en desafíos progresivos.",
    focus: "Lenguaje y memoria semántica",
    available: true,
    href: "/mi-cbc/ludoteca/palabras-del-norte",
  },
  {
    id: "mi-ruta-por-la-ciudad",
    title: "Mi ruta por la ciudad",
    symbol: "🗺️",
    description:
      "Planifica recorridos sencillos conectando puntos de interés y actividades.",
    focus: "Planificación y orientación",
    available: true,
    href: "/mi-cbc/ludoteca/mi-ruta-por-la-ciudad",
  },
  {
    id: "conexiones",
    title: "Conexiones",
    symbol: "🧩",
    description:
      "Agrupa cuatro conceptos, lugares o recuerdos que comparten un tema en común.",
    focus: "Asociación y razonamiento",
    available: true,
    href: "/mi-cbc/ludoteca/conexiones",
  },
  {
    id: "solitario",
    title: "Solitario CBC",
    symbol: "🃏",
    description:
      "El clásico juego de cartas adaptado con letra grande, alto contraste y sin apuro.",
    focus: "Estrategia y calma",
    available: false,
  },
];
