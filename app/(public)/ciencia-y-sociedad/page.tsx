import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Ciencia, sociedad y envejecimiento",
  description:
    "Espacio de divulgación científica y reflexión sobre bienestar cerebral y envejecimiento activo del CBC.",
};

const UPCOMING_TOPICS = [
  {
    id: "alzheimer",
    title: "Avances en investigación del Alzheimer",
    description:
      "Divulgación accesible basada en fuentes científicas sobre prevención y salud cerebral.",
  },
  {
    id: "desafio-colectivo",
    title: "Envejecimiento activo como desafío colectivo",
    description:
      "Cómo las comunidades, familias y organizaciones pueden prepararse para una mayor longevidad.",
  },
  {
    id: "sueno-descanso",
    title: "Sueño y descanso",
    description:
      "La importancia del descanso reparador en la memoria, el ánimo y la calidad de vida.",
  },
] as const;

export default function CienciaYSociedadPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:py-18">
      <header className="max-w-3xl">
        <Badge variant="brand">Divulgación y comunidad</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Ciencia, sociedad y envejecimiento
        </h1>
        <p className="mt-5 text-lg leading-8 text-ink-muted">
          Próximamente publicaremos aquí artículos, notas y reflexiones con
          fecha, autoría y fuentes científicas verificadas para acercar el
          conocimiento sobre bienestar cerebral a toda la comunidad.
        </p>
      </header>

      <Alert variant="info" className="mt-8 p-5">
        Esta sección editorial está en preparación. Los siguientes temas son
        líneas iniciales planificadas (no corresponden todavía a artículos
        publicados).
      </Alert>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-ink">
          Líneas temáticas en preparación
        </h2>
        <ul className="mt-6 grid list-none gap-5 md:grid-cols-3">
          {UPCOMING_TOPICS.map((topic) => (
            <li key={topic.id}>
              <Card className="h-full">
                <Badge variant="neutral">En preparación</Badge>
                <h3 className="mt-3 text-lg font-semibold text-ink">
                  {topic.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {topic.description}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles({ variant: "primary", size: "lg" })}
        >
          Seguir a @{siteConfig.instagramHandle}
        </a>
        <Link
          href="/contacto"
          className={buttonStyles({ variant: "secondary", size: "lg" })}
        >
          Sugerir un tema
        </Link>
      </div>
    </div>
  );
}
