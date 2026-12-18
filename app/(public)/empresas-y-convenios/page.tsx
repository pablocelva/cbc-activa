import type { Metadata } from "next";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Empresas y convenios — Legado Activo",
  description:
    "Soluciones institucionales de bienestar cerebral, envejecimiento activo y transición a la jubilación para empresas, minería, municipios y organizaciones.",
};

const OFFERINGS = [
  "Planes individuales financiados por instituciones",
  "Programas grupales de bienestar cerebral",
  "Ludoteca itinerante",
  "Encuentro Entre Aguas en comunidades locales",
  "Talleres de autocuidado y apoyo a familias",
  "Transición a la jubilación",
  "Transferencia intergeneracional de conocimientos",
] as const;

const MODALITIES = [
  "Convenios anuales",
  "Contratos por proyecto",
  "Financiamiento de membresías",
  "Auspicios comunitarios",
  "Talleres a medida",
] as const;

const LEGADO_DIMENSIONS = [
  "Historia e identidad laboral",
  "Preparación para la jubilación",
  "Bienestar cerebral",
  "Escuela de Saberes Mineros",
  "Continuidad del legado",
  "Tecnología e impacto",
] as const;

export default function EmpresasYConveniosPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:py-18">
      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-empresas-soft px-3 py-1 text-xs font-semibold text-empresas-ink">
          Empresas, minería e instituciones
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Soluciones institucionales para una sociedad que envejece.
        </h1>
        <p className="mt-5 text-lg leading-8 text-ink-muted">
          El {siteConfig.fullName} desarrolla programas de innovación social,
          envejecimiento activo y bienestar cerebral dirigidos a empresas,
          municipalidades, organizaciones e instituciones. Diseñamos propuestas
          adaptadas a cada comunidad, integrando acompañamiento socioeducativo,
          actividades personalizadas, participación intergeneracional y
          herramientas de seguimiento.
        </p>
      </header>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-ink">Nuestra oferta</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-ink-muted">
            {OFFERINGS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-ink">
            Modalidades de colaboración
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-ink-muted">
            {MODALITIES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink-muted">
            Todas las propuestas se cotizan según cobertura, duración y
            objetivos de tu organización.
          </p>
        </Card>
      </div>

      <section
        aria-labelledby="legado-activo-heading"
        className="mt-16 rounded-2xl border border-border border-t-4 border-t-empresas bg-surface-card p-7 shadow-sm md:p-10"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-empresas-ink">
          Programa destacado
        </p>
        <h2
          id="legado-activo-heading"
          className="mt-2 text-2xl font-bold text-ink sm:text-3xl"
        >
          Legado Activo
        </h2>
        <p className="mt-2 font-heading text-lg font-semibold text-empresas-ink">
          La experiencia no se jubila. Se transforma, se comparte y trasciende.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-muted">
          Legado Activo acompaña a trabajadores en su transición hacia la
          jubilación, promueve su bienestar cerebral y busca preservar los
          conocimientos construidos durante su trayectoria laboral.
        </p>
        <p className="mt-3 text-base leading-7 text-ink-muted">
          La <strong>Escuela de Saberes Mineros</strong> conecta trabajadores
          experimentados y nuevas generaciones para documentar y transmitir
          aprendizajes de oficio, con validación técnica de la empresa.
        </p>

        <h3 className="mt-8 text-lg font-semibold text-ink">
          Seis dimensiones de Legado Activo
        </h3>
        <ol className="mt-4 grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LEGADO_DIMENSIONS.map((dim, index) => (
            <li
              key={dim}
              className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-empresas-soft text-sm font-bold text-empresas-ink">
                {index + 1}
              </span>
              <span className="text-sm font-semibold text-ink">{dim}</span>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contacto?tipo=instituciones"
            className={buttonStyles({ variant: "primary", size: "lg" })}
          >
            Solicitar propuesta institucional
          </Link>
          <Link
            href="/metodologia"
            className={buttonStyles({ variant: "secondary", size: "lg" })}
          >
            Ver metodología CBC
          </Link>
        </div>
      </section>
    </div>
  );
}
