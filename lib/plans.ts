export type PlanId = "basico" | "premium";

export type Plan = {
  id: PlanId;
  name: string;
  priceClp: number;
  billingPeriod: "mensual";
  summary: string;
  features: readonly string[];
  highlighted?: boolean;
  /** Cambiar a `true` cuando el equipo confirme su publicación. */
  isPublished: boolean;
  ctaLabel: string;
  ctaHref: string;
};

export const PLANS: readonly Plan[] = [
  {
    id: "basico",
    name: "Plan Básico",
    priceClp: 10990,
    billingPeriod: "mensual",
    summary:
      "Acceso a tu espacio personal de envejecimiento activo, actividades guiadas y ludoteca digital.",
    features: [
      "Perfil de bienestar en las seis dimensiones",
      "Cuaderno digital Mi Proyecto de Vida (privado)",
      "Acceso a contenidos digitales y ludoteca cognitiva",
      "Seguimiento personal de avances y puntos",
    ],
    isPublished: true,
    ctaLabel: "Solicitar información",
    ctaHref: "/contacto?tipo=personas&plan=basico",
  },
  {
    id: "premium",
    name: "Plan Premium",
    priceClp: 39990,
    billingPeriod: "mensual",
    summary:
      "Acompañamiento profesional personalizado y atención domiciliaria para tu Plan Individual de Envejecimiento Activo.",
    features: [
      "Todo lo incluido en el Plan Básico",
      "Entrevista inicial y Plan Individual (ciclo de 90 días)",
      "Acompañamiento profesional y seguimiento mensual",
      "Atención domiciliaria de trabajo social",
      "Reporte periódico de avances",
    ],
    highlighted: true,
    isPublished: false,
    ctaLabel: "Solicitar entrevista de ingreso",
    ctaHref: "/contacto?tipo=personas&plan=premium",
  },
];

export function getPublishedPlans(): Plan[] {
  return PLANS.filter((plan) => plan.isPublished);
}

export function formatClp(amount: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}
