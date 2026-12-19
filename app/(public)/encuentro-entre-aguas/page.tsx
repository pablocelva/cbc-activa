import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { IconCalendar, IconWaves } from "@/components/ui/Icons";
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

const COMMUNITY_DETAILS = [
  {
    id: "como-funciona",
    title: "Qué hacemos en cada encuentro abierto",
    defaultOpen: true,
    content: (
      <p>
        A través de actividades cognitivas, experiencias recreativas,
        movimiento, conversaciones y contenidos científicos accesibles,
        fortalecemos la participación comunitaria y construimos nuevas
        oportunidades de bienestar.
      </p>
    ),
  },
  {
    id: "acceso-territorio",
    title: "Abierto al territorio y sin obligación de contratar",
    content: (
      <p>
        Nuestros encuentros son abiertos a la comunidad y recorren distintos
        barrios y territorios en colaboración con organizaciones sociales,
        instituciones y empresas, siempre <strong>sin obligación de contratar</strong>.
      </p>
    ),
  },
] as const;

export default function EncuentroEntreAguasPage() {
  return (
    <div>
      {/* Apertura editorial */}
      <section className="mx-auto max-w-5xl px-6 py-14 md:py-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <IconWaves className="h-7 w-7 text-comunidad-ink" />
            <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Encuentro Entre Aguas
            </h1>
          </div>
          <p className="mt-2 font-heading text-xl font-semibold text-comunidad-ink">
            Distintos territorios, generaciones que se encuentran.
          </p>
          <p className="mt-5 text-lg leading-8 text-ink-muted">
            Programa comunitario itinerante del {siteConfig.fullName} que nace
            en {siteConfig.location} para promover el bienestar cerebral, el
            aprendizaje y el encuentro entre generaciones, abierto sin costo.
          </p>
        </div>

        <div className="mt-10 max-w-3xl">
          <Accordion items={COMMUNITY_DETAILS} groupName="encuentro-comunidad" />
        </div>
      </section>

      {/* Agenda comunitaria sobre papel claro */}
      <section className="border-y border-border bg-surface-card">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              Próximas actividades
            </h2>
            <p className="mt-3 text-base leading-7 text-ink-muted">
              Consulta nuestras próximas jornadas o contáctanos para llevar
              Encuentro Entre Aguas a tu barrio u organización.
            </p>
          </div>

          <ul className="mt-10 list-none divide-y divide-border border-y border-border">
            {UPCOMING_EVENTS.map((event) => (
              <li
                key={event.id}
                className="grid gap-4 py-6 md:grid-cols-12 md:items-start"
              >
                <div className="flex items-center gap-2.5 text-sm font-semibold text-comunidad-ink md:col-span-3">
                  <IconCalendar className="h-4 w-4" />
                  <span>{event.month}</span>
                </div>

                <div className="md:col-span-6">
                  <h3 className="text-xl font-bold text-ink">{event.title}</h3>
                  <p className="mt-2 text-base leading-7 text-ink-muted">
                    {event.description}
                  </p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <Badge variant="warning">{event.status}</Badge>
                </div>
              </li>
            ))}
          </ul>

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

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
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
      </section>
    </div>
  );
}
