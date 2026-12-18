import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Encuentro Entre Aguas",
  description:
    "Programa comunitario itinerante y abierto del CBC en Antofagasta para promover el bienestar cerebral y el encuentro entre generaciones.",
};

const UPCOMING_EVENTS = [
  {
    id: "enero-2027",
    month: "Enero 2027",
    title: "Encuentro y charla de bienestar cerebral",
    description:
      "Espacio abierto con actividades cognitivas, conversación y contenidos científicos accesibles para toda la comunidad.",
    status: "Fecha y lugar por confirmar",
  },
  {
    id: "febrero-2027",
    month: "Febrero 2027",
    title: "Encuentro y charla de envejecimiento activo",
    description:
      "Jornada participativa de aprendizaje, recreación, movimiento y encuentro intergeneracional en el territorio.",
    status: "Fecha y lugar por confirmar",
  },
] as const;

export default function EncuentroEntreAguasPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:py-18">
      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-comunidad-soft px-3 py-1 text-xs font-semibold text-comunidad-ink">
          Comunidad y territorio · Abierto sin costo
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Encuentro Entre Aguas
        </h1>
        <p className="mt-2 font-heading text-xl font-semibold text-comunidad-ink">
          Distintos territorios, generaciones que se encuentran.
        </p>
        <p className="mt-5 text-lg leading-8 text-ink-muted">
          Encuentro Entre Aguas es un programa comunitario itinerante del{" "}
          {siteConfig.fullName} que nace en Antofagasta para promover el
          bienestar cerebral, el aprendizaje y el encuentro entre generaciones.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-muted">
          A través de actividades cognitivas, experiencias recreativas,
          movimiento, conversaciones y contenidos científicos accesibles,
          buscamos fortalecer la participación comunitaria y construir nuevas
          oportunidades de bienestar. Nuestros encuentros están abiertos a la
          comunidad y recorren distintos territorios, en colaboración con
          organizaciones sociales, instituciones y empresas —{" "}
          <strong>sin obligación de contratar</strong>.
        </p>
      </header>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-ink">Próximas actividades</h2>
        <p className="mt-2 text-base text-ink-muted">
          Consulta nuestras próximas jornadas o contáctanos para llevar
          Encuentro Entre Aguas a tu barrio u organización.
        </p>

        <ul className="mt-6 grid list-none gap-5 md:grid-cols-2">
          {UPCOMING_EVENTS.map((event) => (
            <li key={event.id}>
              <Card className="h-full border-t-4 border-t-comunidad">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-comunidad-ink">
                    {event.month}
                  </p>
                  <Badge variant="warning">{event.status}</Badge>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-ink">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {event.description}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <Alert variant="info" className="mt-10 p-5">
        Publicaremos las fechas y ubicaciones definitivas apenas estén
        confirmadas. También puedes seguir nuestras novedades en{" "}
        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline"
        >
          @{siteConfig.instagramHandle}
        </a>
        .
      </Alert>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/contacto?tipo=comunidad"
          className={buttonStyles({ variant: "primary", size: "lg" })}
        >
          Participar u organizar un encuentro
        </Link>
        <Link
          href="/quienes-somos"
          className={buttonStyles({ variant: "secondary", size: "lg" })}
        >
          Conocer al CBC
        </Link>
      </div>
    </div>
  );
}
