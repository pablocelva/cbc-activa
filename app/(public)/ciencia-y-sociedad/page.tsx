import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { IconBook } from "@/components/ui/Icons";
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
    <div>
      <section className="mx-auto max-w-5xl px-6 py-14 md:py-20">
        <header className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Ciencia, sociedad y envejecimiento
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink-muted">
            Próximamente publicaremos aquí artículos, notas y reflexiones con
            fecha, autoría y fuentes científicas verificadas para acercar el
            conocimiento sobre bienestar cerebral a toda la comunidad.
          </p>
        </header>

        <Alert variant="info" className="mt-8 max-w-3xl p-5">
          Esta sección editorial está en preparación. Los siguientes temas son
          líneas iniciales planificadas (no corresponden todavía a artículos
          publicados).
        </Alert>
      </section>

      <section className="border-y border-border bg-surface-card">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">
            Líneas temáticas en preparación
          </h2>

          <ul className="mt-8 list-none divide-y divide-border border-y border-border">
            {UPCOMING_TOPICS.map((topic) => (
              <li
                key={topic.id}
                className="flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="flex max-w-2xl items-start gap-3.5">
                  <IconBook className="mt-1 h-5 w-5 text-brand" />
                  <div>
                    <h3 className="text-lg font-bold text-ink">
                      {topic.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-7 text-ink-muted">
                      {topic.description}
                    </p>
                  </div>
                </div>
                <Badge variant="neutral" className="w-fit shrink-0">
                  En preparación
                </Badge>
              </li>
            ))}
          </ul>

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
      </section>
    </div>
  );
}
