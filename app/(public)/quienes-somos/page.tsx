import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { buttonStyles } from "@/components/ui/Button";
import { IconCompass, IconSprout, IconWaves } from "@/components/ui/Icons";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description: `Conoce la misión, visión y propósito del ${siteConfig.fullName} (${siteConfig.brandName}) en ${siteConfig.location}.`,
};

const ENFOQUE_ITEMS = [
  {
    id: "enfoque",
    title: "Cómo entendemos el envejecimiento activo",
    defaultOpen: true,
    content: (
      <p>
        Integramos conocimientos científicos, intervención socioeducativa,
        tecnología y participación comunitaria para acompañar a las personas
        durante las distintas etapas del envejecimiento. Creemos en una sociedad
        que reconoce las capacidades, experiencias, conocimientos y derechos de
        las personas mayores, promoviendo su autonomía y participación activa.
      </p>
    ),
  },
  {
    id: "territorio",
    title: `Vocación territorial desde ${siteConfig.location}`,
    content: (
      <p>
        Nacemos en Antofagasta para responder con cercanía, lenguaje claro y
        evidencia práctica a personas mayores, familias, organizaciones locales
        y empresas de la región y del país.
      </p>
    ),
  },
] as const;

export default function QuienesSomosPage() {
  return (
    <div>
      {/* Apertura editorial limpia */}
      <section className="mx-auto max-w-5xl px-6 py-14 md:py-20">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Quiénes somos
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink-muted">
            El {siteConfig.fullName} ({siteConfig.brandName}) es una iniciativa
            de innovación social y tecnológica que nace en {siteConfig.location}{" "}
            con el propósito de promover el bienestar cerebral, el
            envejecimiento activo y la construcción de proyectos de vida con
            sentido.
          </p>
        </div>

        <div className="mt-10 max-w-3xl">
          <Accordion items={ENFOQUE_ITEMS} groupName="quienes-somos" />
        </div>
      </section>

      {/* Misión y Visión sobre papel claro con divisoria editorial */}
      <section className="border-y border-border bg-surface-card">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:divide-x md:divide-border">
            <div className="md:pr-10">
              <h2 className="text-2xl font-bold text-brand">Misión</h2>
              <p className="mt-4 text-base leading-7 text-ink-muted">
                Promover el bienestar cerebral y el envejecimiento activo
                mediante experiencias personalizadas, innovación tecnológica y
                estrategias socioeducativas que fortalezcan la autonomía, la
                participación social y la calidad de vida.
              </p>
            </div>

            <div className="md:pl-10">
              <h2 className="text-2xl font-bold text-brand">Visión</h2>
              <p className="mt-4 text-base leading-7 text-ink-muted">
                Ser un referente nacional en innovación social y tecnológica
                aplicada al envejecimiento activo, contribuyendo a construir
                comunidades y organizaciones preparadas para los desafíos de la
                longevidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sello y propósito en banda de contraste */}
      <section className="bg-sidebar text-white">
        <div className="mx-auto max-w-5xl px-6 py-14 md:py-16">
          <h2 className="text-base font-semibold text-brand-soft">
            Nuestro sello
          </h2>
          <p className="mt-3 max-w-3xl font-heading text-2xl font-bold leading-snug text-white sm:text-3xl">
            “{siteConfig.seal}”
          </p>
          <p className="mt-4 text-base text-brand-soft">
            Propósito: {siteConfig.purpose}
          </p>
        </div>
      </section>

      {/* Tres programas en lista editorial */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">
            Tres programas, un mismo propósito
          </h2>
          <p className="mt-3 text-base leading-7 text-ink-muted">
            Nuestros programas comparten metodología, enfoque centrado en la
            persona y vocación territorial.
          </p>
        </div>

        <ul className="mt-10 list-none divide-y divide-border border-y border-border">
          <li className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <IconSprout className="h-5 w-5 text-personas-ink" />
                <h3 className="text-lg font-bold text-ink">
                  Mi Plan de Bienestar Cerebral
                </h3>
              </div>
              <p className="mt-1.5 text-base leading-7 text-ink-muted">
                Dirigido a personas y familias que buscan acompañamiento
                personalizado para envejecer activamente.
              </p>
            </div>
            <Link
              href="/personas-y-familias"
              className="shrink-0 text-sm font-semibold text-personas-ink underline underline-offset-4"
            >
              Ver programa
            </Link>
          </li>

          <li className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <IconWaves className="h-5 w-5 text-comunidad-ink" />
                <h3 className="text-lg font-bold text-ink">
                  Encuentro Entre Aguas
                </h3>
              </div>
              <p className="mt-1.5 text-base leading-7 text-ink-muted">
                Programa comunitario itinerante y abierto al territorio, sin
                obligación de contratar.
              </p>
            </div>
            <Link
              href="/encuentro-entre-aguas"
              className="shrink-0 text-sm font-semibold text-comunidad-ink underline underline-offset-4"
            >
              Ver encuentros
            </Link>
          </li>

          <li className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <IconCompass className="h-5 w-5 text-empresas-ink" />
                <h3 className="text-lg font-bold text-ink">Legado Activo</h3>
              </div>
              <p className="mt-1.5 text-base leading-7 text-ink-muted">
                Convenios institucionales con empresas, minería, municipios y
                organizaciones.
              </p>
            </div>
            <Link
              href="/empresas-y-convenios"
              className="shrink-0 text-sm font-semibold text-empresas-ink underline underline-offset-4"
            >
              Ver convenios
            </Link>
          </li>
        </ul>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/metodologia"
            className={buttonStyles({ variant: "primary", size: "lg" })}
          >
            Conoce nuestra metodología
          </Link>
          <Link
            href="/contacto"
            className={buttonStyles({ variant: "secondary", size: "lg" })}
          >
            Conversar con el equipo
          </Link>
        </div>
      </section>
    </div>
  );
}
