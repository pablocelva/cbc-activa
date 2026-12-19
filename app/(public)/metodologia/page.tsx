import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { Alert } from "@/components/ui/Alert";
import { buttonStyles } from "@/components/ui/Button";
import { ACTIVE_DIMENSIONS } from "@/lib/dimensions";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Nuestra metodología",
  description:
    "Conoce el ciclo continuo de acompañamiento personalizado y las seis dimensiones del bienestar del CBC.",
};

const METHODOLOGY_STEPS = [
  {
    step: 1,
    title: "Historia de vida",
    description:
      "Escuchamos tu trayectoria, experiencias significativas y lo que te identifica.",
  },
  {
    step: 2,
    title: "Fortalezas",
    description:
      "Reconocemos tus capacidades, saberes, intereses y recursos personales.",
  },
  {
    step: 3,
    title: "Prioridades personales",
    description:
      "Definimos juntos qué es lo más importante para ti en esta etapa.",
  },
  {
    step: 4,
    title: "Metas consensuadas",
    description:
      "Acordamos objetivos concretos, alcanzables y respetuosos de tu ritmo.",
  },
  {
    step: 5,
    title: "Intervención",
    description:
      "Pones en marcha actividades, experiencias y dinámicas elegidas contigo.",
  },
  {
    step: 6,
    title: "Evidencia de progreso",
    description:
      "Observamos avances en tus propias metas, sin rankings ni etiquetas clínicas.",
  },
  {
    step: 7,
    title: "Reformulación del proyecto vital",
    description:
      "Al cerrar cada ciclo, revisamos aprendizajes y proyectamos nuevos desafíos.",
  },
] as const;

export default function MetodologiaPage() {
  const dimensionAccordionItems = ACTIVE_DIMENSIONS.map((dimension, index) => ({
    id: dimension.id,
    meta: `Dimensión ${dimension.order}`,
    title: dimension.name,
    defaultOpen: index === 0,
    content: <p>{dimension.shortDescription}</p>,
  }));

  return (
    <div>
      {/* Apertura editorial */}
      <section className="mx-auto max-w-5xl px-6 py-14 md:py-20">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Tu vida, tus decisiones, tu plan.
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink-muted">
            En el {siteConfig.fullName} construimos planes personalizados de
            envejecimiento activo a partir de seis dimensiones del bienestar,
            respetando siempre las decisiones, preferencias y ritmos de cada
            participante.
          </p>
        </div>
      </section>

      {/* Ciclo continuo en recorrido vertical numerado (reemplaza grilla de 7 cards) */}
      <section className="border-y border-border bg-surface-card">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-bold leading-snug text-ink sm:text-3xl">
                Un ciclo continuo con la persona al centro
              </h2>
              <p className="mt-4 text-base leading-7 text-ink-muted">
                Principio rector: “{siteConfig.seal}”
              </p>
            </div>

            <ol className="list-none space-y-6 lg:col-span-8">
              {METHODOLOGY_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex items-start gap-4 border-b border-border pb-6 last:border-b-0 last:pb-0"
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-sm font-bold text-white">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-1 text-base leading-7 text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Seis dimensiones dosificadas en acordeón accesible (reemplaza 6 cards repetidas) */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold leading-snug text-ink sm:text-3xl">
              Las seis dimensiones del bienestar
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-muted">
              Abordamos el envejecimiento activo de forma integral, mirando a la
              persona completa. Selecciona cada dimensión para leer su enfoque.
            </p>
          </div>

          <div className="lg:col-span-8">
            <Accordion
              items={dimensionAccordionItems}
              groupName="dimensiones-cbc"
            />
          </div>
        </div>

        <Alert
          variant="info"
          title="Alcance de nuestro acompañamiento"
          className="mt-14 p-6"
        >
          {siteConfig.medicalDisclaimer}
        </Alert>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/personas-y-familias"
            className={buttonStyles({ variant: "primary", size: "lg" })}
          >
            Explorar Mi Plan de Bienestar Cerebral
          </Link>
          <Link
            href="/contacto?tipo=personas"
            className={buttonStyles({ variant: "secondary", size: "lg" })}
          >
            Solicitar orientación
          </Link>
        </div>
      </section>
    </div>
  );
}
