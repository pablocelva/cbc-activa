import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  IconBook,
  IconCalendar,
  IconCompass,
  IconWaves,
} from "@/components/ui/Icons";
import { MOCK_PARTICIPANT } from "@/features/portal/mock-data";

export default function MiCbcHomePage() {
  const cyclePercent = Math.round(
    (MOCK_PARTICIPANT.cycleDay / MOCK_PARTICIPANT.cycleTotalDays) * 100
  );

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      {/* Cabecera de bienvenida + barra de progreso PIEA integrada */}
      <header className="flex flex-col gap-6 border-b border-border pb-8 @2xl:flex-row @2xl:items-end @2xl:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold text-ink">
            Hola, {MOCK_PARTICIPANT.preferredName}
          </h1>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            Qué gusto verte por aquí. Este es tu espacio personal ({MOCK_PARTICIPANT.planName})
            para avanzar a tu ritmo.
          </p>
        </div>

        <div className="w-full max-w-xs rounded-xl border border-border bg-surface-card p-4">
          <div className="flex items-baseline justify-between gap-2 text-sm">
            <span className="font-semibold text-ink">Ciclo PIEA</span>
            <span className="font-heading font-bold text-brand">
              Día {MOCK_PARTICIPANT.cycleDay} de {MOCK_PARTICIPANT.cycleTotalDays}
            </span>
          </div>
          <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${cyclePercent}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-ink-muted">
            Próxima revisión sugerida: día {MOCK_PARTICIPANT.nextReviewDay}
          </p>
        </div>
      </header>

      <Alert variant="info" title="Recordatorio de CBC Consciente">
        Recuerda hacer pausas breves, hidratarte y descansar la vista cada 20 o
        30 minutos. Aquí no hay apuro.
      </Alert>

      {/* Próxima actividad y seguimiento en 2 columnas equilibradas */}
      <section aria-label="Agenda y seguimiento" className="grid gap-6 @xl:grid-cols-2">
        <Card className="flex flex-col justify-between border-l-4 border-l-personas p-6">
          <div>
            <p className="text-sm font-semibold text-personas-ink">
              Próxima actividad sugerida
            </p>
            <h2 className="mt-2 text-xl font-bold text-ink">
              {MOCK_PARTICIPANT.nextActivity.title}
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              {MOCK_PARTICIPANT.nextActivity.schedule}
            </p>
          </div>
          <div className="mt-4">
            <Badge variant="brand">
              {MOCK_PARTICIPANT.nextActivity.dimension}
            </Badge>
          </div>
        </Card>

        <Card className="flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-brand">
              <IconCalendar className="h-4 w-4" />
              <span>Próximo seguimiento</span>
            </div>
            <p className="mt-2 text-lg font-semibold text-ink">
              {MOCK_PARTICIPANT.nextFollowUp}
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              ¿Necesitas reagendar o consultar algo con el equipo?
            </p>
          </div>
          <div className="mt-4">
            <Link
              href="/contacto?tipo=personas"
              className="inline-block text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand-hover"
            >
              Escribir al equipo
            </Link>
          </div>
        </Card>
      </section>

      {/* Accesos rápidos en filas limpias con íconos SVG */}
      <section>
        <h2 className="text-xl font-bold text-ink">Accesos rápidos</h2>
        <ul className="mt-4 list-none divide-y divide-border border-y border-border bg-surface-card px-5">
          <li className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                <IconWaves className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-ink">
                  Memorias de nuestra costa
                </h3>
                <p className="mt-0.5 text-sm text-ink-muted">
                  Prueba la demo interactiva de la ludoteca digital.
                </p>
              </div>
            </div>
            <Link
              href="/mi-cbc/ludoteca/memorias-de-nuestra-costa"
              className={buttonStyles({
                variant: "primary",
                size: "md",
                className: "shrink-0",
              })}
            >
              Jugar ahora
            </Link>
          </li>

          <li className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-personas-soft text-personas-ink">
                <IconBook className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-ink">
                  Mi Proyecto de Vida
                </h3>
                <p className="mt-0.5 text-sm text-ink-muted">
                  Escribe tus recuerdos, fortalezas y sueños en tu cuaderno
                  privado.
                </p>
              </div>
            </div>
            <Link
              href="/mi-cbc/proyecto-de-vida"
              className={buttonStyles({
                variant: "secondary",
                size: "md",
                className: "shrink-0",
              })}
            >
              Abrir cuaderno
            </Link>
          </li>

          <li className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-comunidad-soft text-comunidad-ink">
                <IconCompass className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-ink">
                  Mis seis dimensiones y metas
                </h3>
                <p className="mt-0.5 text-sm text-ink-muted">
                  Revisa tu Plan Individual de Envejecimiento Activo.
                </p>
              </div>
            </div>
            <Link
              href="/mi-cbc/dimensiones"
              className={buttonStyles({
                variant: "secondary",
                size: "md",
                className: "shrink-0",
              })}
            >
              Ver mi plan
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
