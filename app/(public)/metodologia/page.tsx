import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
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
  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:py-18">
      <header className="max-w-3xl">
        <Badge variant="brand">Nuestra metodología</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Tu vida, tus decisiones, tu plan.
        </h1>
        <p className="mt-5 text-lg leading-8 text-ink-muted">
          En el {siteConfig.fullName} entendemos que cada persona tiene una
          historia, intereses, capacidades y proyectos diferentes. Por eso
          construimos planes personalizados de envejecimiento activo,
          considerando seis dimensiones del bienestar y respetando las
          decisiones, preferencias y ritmos de cada participante.
        </p>
      </header>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-ink">
          Un ciclo continuo con la persona al centro
        </h2>
        <p className="mt-2 text-base text-ink-muted">
          Principio rector: “{siteConfig.seal}”
        </p>

        <ol className="mt-8 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {METHODOLOGY_STEPS.map((item) => (
            <li key={item.step}>
              <Card className="h-full p-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand font-heading text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {item.description}
                </p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-ink">
          Las seis dimensiones del bienestar
        </h2>
        <p className="mt-2 max-w-3xl text-base text-ink-muted">
          Abordamos el envejecimiento activo de forma integral, mirando a la
          persona completa y no solo un aspecto aislado.
        </p>

        <ol className="mt-8 grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIVE_DIMENSIONS.map((dimension) => (
            <li key={dimension.id}>
              <Card className="h-full border-t-4 border-t-brand p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                  Dimensión {dimension.order}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {dimension.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {dimension.shortDescription}
                </p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <Alert
        variant="info"
        title="Alcance de nuestro acompañamiento"
        className="mt-12 p-6"
      >
        {siteConfig.medicalDisclaimer}
      </Alert>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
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
    </div>
  );
}
