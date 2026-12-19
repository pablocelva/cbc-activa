import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { buttonStyles } from "@/components/ui/Button";
import { IconCheck, IconCompass } from "@/components/ui/Icons";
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

const LEGADO_DETAIL_ITEMS = [
  {
    id: "transicion",
    title: "Acompañamiento hacia la jubilación",
    defaultOpen: true,
    content: (
      <p>
        Legado Activo acompaña a trabajadores en su transición hacia la
        jubilación, promueve su bienestar cerebral y busca preservar los
        conocimientos construidos durante su trayectoria laboral.
      </p>
    ),
  },
  {
    id: "saberes-mineros",
    title: "Escuela de Saberes Mineros",
    content: (
      <p>
        La <strong>Escuela de Saberes Mineros</strong> conecta trabajadores
        experimentados y nuevas generaciones para documentar y transmitir
        aprendizajes de oficio, con validación técnica de la empresa.
      </p>
    ),
  },
] as const;

export default function EmpresasYConveniosPage() {
  return (
    <div>
      {/* Apertura editorial */}
      <section className="mx-auto max-w-5xl px-6 py-14 md:py-20">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Soluciones institucionales para una sociedad que envejece.
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink-muted">
            El {siteConfig.fullName} diseña programas de innovación social,
            envejecimiento activo y bienestar cerebral para empresas, minería,
            municipalidades y organizaciones, integrando acompañamiento
            socioeducativo, actividades personalizadas y seguimiento.
          </p>
        </div>
      </section>

      {/* Oferta y modalidades en doble columna editorial sin cajas pesadas */}
      <section className="border-y border-border bg-surface-card">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="grid gap-12 md:grid-cols-2 md:divide-x md:divide-border">
            <div className="md:pr-10">
              <h2 className="text-2xl font-bold text-ink">Nuestra oferta</h2>
              <ul className="mt-6 list-none space-y-3 text-base text-ink-muted">
                {OFFERINGS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <IconCheck className="mt-1 h-4 w-4 text-empresas-ink" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:pl-10">
              <h2 className="text-2xl font-bold text-ink">
                Modalidades de colaboración
              </h2>
              <ul className="mt-6 list-none space-y-3 text-base text-ink-muted">
                {MODALITIES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <IconCheck className="mt-1 h-4 w-4 text-empresas-ink" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-4 text-sm leading-6 text-ink-muted">
                Todas las propuestas se cotizan según cobertura, duración y
                objetivos de tu organización.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Legado Activo en banda propia (sin tarjeta dentro de tarjeta) */}
      <section
        aria-labelledby="legado-activo-heading"
        className="border-b border-border bg-empresas-soft/55"
      >
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="flex items-center gap-3">
            <IconCompass className="h-6 w-6 text-empresas-ink" />
            <h2
              id="legado-activo-heading"
              className="text-2xl font-bold text-ink sm:text-3xl"
            >
              Legado Activo
            </h2>
          </div>

          <p className="mt-2 max-w-3xl font-heading text-lg font-semibold text-empresas-ink">
            La experiencia no se jubila. Se transforma, se comparte y
            trasciende.
          </p>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Accordion items={LEGADO_DETAIL_ITEMS} groupName="legado-activo" />
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-lg font-bold text-ink">
                Seis dimensiones de Legado Activo
              </h3>
              <ol className="mt-4 list-none divide-y divide-border border-y border-border">
                {LEGADO_DIMENSIONS.map((dim, index) => (
                  <li
                    key={dim}
                    className="flex items-center gap-3.5 py-3.5 text-base font-medium text-ink"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-card font-heading text-xs font-bold text-empresas-ink">
                      {index + 1}
                    </span>
                    <span>{dim}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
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
        </div>
      </section>
    </div>
  );
}
