import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { IconCompass, IconSprout, IconWaves } from "@/components/ui/Icons";
import { siteConfig } from "@/lib/site-config";

const PROGRAMS = [
  {
    id: "personas",
    title: "Mi Plan de Bienestar Cerebral",
    audience: "Personas y familias",
    description:
      "Acompañamiento personalizado para envejecer activamente, a tu ritmo y respetando tus decisiones.",
    href: "/personas-y-familias",
    cta: "Explorar Mi Plan",
    accentBorder: "border-l-personas",
    accentText: "text-personas-ink",
    accentBg: "bg-personas-soft",
    Icon: IconSprout,
  },
  {
    id: "comunidad",
    title: "Encuentro Entre Aguas",
    audience: "Comunidad y territorio",
    description:
      "Espacios abiertos de aprendizaje, bienestar y participación comunitaria entre generaciones.",
    href: "/encuentro-entre-aguas",
    cta: "Ver encuentros comunitarios",
    accentBorder: "border-l-comunidad",
    accentText: "text-comunidad-ink",
    accentBg: "bg-comunidad-soft",
    Icon: IconWaves,
  },
  {
    id: "empresas",
    title: "Legado Activo",
    audience: "Empresas e instituciones",
    description:
      "Preparación para la jubilación y transferencia intergeneracional de saberes para empresas e instituciones.",
    href: "/empresas-y-convenios",
    cta: "Conocer convenios institucionales",
    accentBorder: "border-l-empresas",
    accentText: "text-empresas-ink",
    accentBg: "bg-empresas-soft",
    Icon: IconCompass,
  },
] as const;

export default function Home() {
  const visiblePrograms = siteConfig.features.showCompaniesProgram
    ? PROGRAMS
    : PROGRAMS.filter((item) => item.id !== "empresas");

  return (
    <div>
      {/* Hero editorial asimétrico: mensaje + acciones a la izquierda, mapa de programas a la derecha */}
      <section className="mx-auto max-w-6xl px-6 py-12 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Tu historia continúa. Tu bienestar cerebral también.
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-8 text-ink-muted">
              Acompañamos a las personas a construir una vida activa, autónoma y
              con sentido, integrando ciencia, tecnología y comunidad en{" "}
              {siteConfig.location}.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/personas-y-familias"
                className={buttonStyles({ variant: "primary", size: "lg" })}
              >
                Conoce nuestros programas
              </Link>
              {siteConfig.features.showCompaniesProgram && (
                <Link
                  href="/empresas-y-convenios"
                  className={buttonStyles({ variant: "secondary", size: "lg" })}
                >
                  Solicitar una propuesta institucional
                </Link>
              )}
            </div>
          </div>

          <aside
            aria-label="Accesos directos a programas del CBC"
            className="rounded-2xl border border-border bg-surface-card p-6 shadow-sm lg:col-span-5"
          >
            <p className="text-sm font-semibold text-ink-muted">
              Tres caminos según tu necesidad
            </p>

            <ul className="mt-4 list-none divide-y divide-border">
              {visiblePrograms.map((program) => {
                const { Icon } = program;
                return (
                  <li key={program.id} className="py-3.5 first:pt-1 last:pb-1">
                    <Link
                      href={program.href}
                      className="group flex items-start gap-3.5 rounded-lg p-1.5 transition-colors hover:bg-surface"
                    >
                      <span
                        className={[
                          "mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                          program.accentBg,
                          program.accentText,
                        ].join(" ")}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-heading text-base font-bold text-ink group-hover:text-brand">
                          {program.title}
                        </span>
                        <span className="mt-0.5 block text-sm text-ink-muted">
                          {program.audience}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </section>

      {/* Banda editorial sobre papel claro: detalle escaneable de los programas sin tarjetas repetidas */}
      <section className="border-y border-border bg-surface-card">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-bold leading-snug text-ink sm:text-3xl">
                Programas pensados para cada etapa
              </h2>
              <p className="mt-4 text-base leading-7 text-ink-muted">
                {siteConfig.tagline}. Cada programa comparte nuestra metodología
                centrada en la persona y su proyecto de vida.
              </p>
              <Link
                href="/metodologia"
                className="mt-6 inline-block text-base font-semibold text-brand underline underline-offset-4 hover:text-brand-hover"
              >
                Conocer la metodología CBC
              </Link>
            </div>

            <ul className="list-none divide-y divide-border lg:col-span-8">
              {visiblePrograms.map((program) => {
                const { Icon } = program;
                return (
                  <li
                    key={program.id}
                    className={[
                      "border-l-4 py-6 pl-5 first:pt-2 last:pb-2 sm:pl-6",
                      program.accentBorder,
                    ].join(" ")}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={["h-5 w-5", program.accentText].join(" ")} />
                      <h3 className="text-xl font-bold text-ink">
                        {program.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 max-w-2xl text-base leading-7 text-ink-muted">
                      {program.description}
                    </p>

                    <Link
                      href={program.href}
                      className={[
                        "mt-3 inline-block text-sm font-semibold underline underline-offset-4",
                        program.accentText,
                      ].join(" ")}
                    >
                      {program.cta}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Banda de cierre en verde petróleo profundo: propósito e invitación directa */}
      <section className="bg-sidebar text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-12 md:items-center md:py-20 lg:flex lg:items-center lg:justify-between">
          <div className="md:col-span-7 lg:max-w-2xl">
            <h2 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
              {siteConfig.purpose}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-brand-soft">
              “{siteConfig.seal}”
            </p>
          </div>

          <div className="flex flex-col gap-3 md:col-span-5 lg:shrink-0 lg:flex-row">
            <Link
              href="/login"
              className={buttonStyles({
                variant: "primary",
                size: "lg",
                className: "w-full lg:w-auto",
              })}
            >
              Ingresar a {siteConfig.portalName}
            </Link>
            <Link
              href="/contacto"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-sidebar-border bg-sidebar-hover px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-brand lg:w-auto"
            >
              Conversar con el equipo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
