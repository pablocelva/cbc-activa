import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description: `Conoce la misión, visión y propósito del ${siteConfig.fullName} (${siteConfig.brandName}) en ${siteConfig.location}.`,
};

export default function QuienesSomosPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:py-18">
      <header className="max-w-3xl">
        <Badge variant="brand">{siteConfig.location}</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Quiénes somos
        </h1>
        <p className="mt-5 text-lg leading-8 text-ink-muted">
          El {siteConfig.fullName} ({siteConfig.brandName}) es una iniciativa de
          innovación social y tecnológica que nace en Antofagasta con el
          propósito de promover el bienestar cerebral, el envejecimiento activo
          y la construcción de proyectos de vida con sentido.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-muted">
          Integramos conocimientos científicos, intervención socioeducativa,
          tecnología y participación comunitaria para acompañar a las personas
          durante las distintas etapas del envejecimiento. Creemos en una
          sociedad que reconoce las capacidades, experiencias, conocimientos y
          derechos de las personas mayores, promoviendo su autonomía y
          participación activa.
        </p>
      </header>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-brand">Misión</h2>
          <p className="mt-3 text-base leading-7 text-ink-muted">
            Promover el bienestar cerebral y el envejecimiento activo mediante
            experiencias personalizadas, innovación tecnológica y estrategias
            socioeducativas que fortalezcan la autonomía, la participación
            social y la calidad de vida.
          </p>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-brand">Visión</h2>
          <p className="mt-3 text-base leading-7 text-ink-muted">
            Ser un referente nacional en innovación social y tecnológica
            aplicada al envejecimiento activo, contribuyendo a construir
            comunidades y organizaciones preparadas para los desafíos de la
            longevidad.
          </p>
        </Card>
      </div>

      <Alert
        variant="info"
        title="Nuestro sello"
        className="mt-10 p-6 text-base"
      >
        <p className="font-semibold">“{siteConfig.seal}”</p>
        <p className="mt-2">Propósito: {siteConfig.purpose}</p>
      </Alert>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-ink">
          Tres programas, un mismo propósito
        </h2>
        <p className="mt-2 text-base text-ink-muted">
          Nuestros programas comparten metodología, enfoque centrado en la
          persona y vocación territorial.
        </p>

        <ul className="mt-6 grid list-none gap-5 md:grid-cols-3">
          <li>
            <Card className="h-full border-t-4 border-t-personas">
              <h3 className="text-lg font-semibold text-ink">
                Mi Plan de Bienestar Cerebral
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                Dirigido a personas y familias que buscan acompañamiento
                personalizado para envejecer activamente.
              </p>
              <Link
                href="/personas-y-familias"
                className="mt-4 inline-block text-sm font-semibold text-personas-ink underline"
              >
                Ver programa <span aria-hidden="true">→</span>
              </Link>
            </Card>
          </li>

          <li>
            <Card className="h-full border-t-4 border-t-comunidad">
              <h3 className="text-lg font-semibold text-ink">
                Encuentro Entre Aguas
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                Programa comunitario itinerante y abierto al territorio, sin
                obligación de contratar.
              </p>
              <Link
                href="/encuentro-entre-aguas"
                className="mt-4 inline-block text-sm font-semibold text-comunidad-ink underline"
              >
                Ver encuentros <span aria-hidden="true">→</span>
              </Link>
            </Card>
          </li>

          <li>
            <Card className="h-full border-t-4 border-t-empresas">
              <h3 className="text-lg font-semibold text-ink">Legado Activo</h3>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                Convenios institucionales con empresas, minería, municipios y
                organizaciones.
              </p>
              <Link
                href="/empresas-y-convenios"
                className="mt-4 inline-block text-sm font-semibold text-empresas-ink underline"
              >
                Ver convenios <span aria-hidden="true">→</span>
              </Link>
            </Card>
          </li>
        </ul>
      </section>

      <div className="mt-14 flex flex-col gap-3 sm:flex-row">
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
    </div>
  );
}
