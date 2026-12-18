import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MOCK_PARTICIPANT } from "@/features/portal/mock-data";
import { siteConfig } from "@/lib/site-config";

export default function MiCbcHomePage() {
  const cyclePercent = Math.round(
    (MOCK_PARTICIPANT.cycleDay / MOCK_PARTICIPANT.cycleTotalDays) * 100
  );

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header>
        <p className="text-sm font-semibold text-brand">
          {siteConfig.portalName} · {MOCK_PARTICIPANT.planName}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-ink">
          Hola, {MOCK_PARTICIPANT.preferredName}
        </h1>
        <p className="mt-2 text-base text-ink-muted">
          Qué gusto verte por aquí. Este es tu espacio personal para avanzar a
          tu ritmo.
        </p>
      </header>

      <Alert variant="info" title="Recordatorio de CBC Consciente">
        Recuerda hacer pausas breves, hidratarte y descansar la vista cada 20 o
        30 minutos. Aquí no hay apuro.
      </Alert>

      <div className="grid gap-5 md:grid-cols-3">
        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">
            Próxima actividad sugerida
          </p>
          <h2 className="mt-2 text-lg font-bold text-ink">
            {MOCK_PARTICIPANT.nextActivity.title}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {MOCK_PARTICIPANT.nextActivity.schedule}
          </p>
          <div className="mt-3">
            <Badge variant="brand">
              {MOCK_PARTICIPANT.nextActivity.dimension}
            </Badge>
          </div>
        </Card>

        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">
            Mi ciclo actual (PIEA)
          </p>
          <p className="mt-2 font-heading text-2xl font-bold text-ink">
            Día {MOCK_PARTICIPANT.cycleDay} de {MOCK_PARTICIPANT.cycleTotalDays}
          </p>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${cyclePercent}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-ink-muted">
            Próxima revisión: día {MOCK_PARTICIPANT.nextReviewDay}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">
            Próximo seguimiento
          </p>
          <p className="mt-2 text-base font-semibold text-ink">
            {MOCK_PARTICIPANT.nextFollowUp}
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            ¿Necesitas reagendar o consultar algo?
          </p>
          <Link
            href="/contacto?tipo=personas"
            className="mt-3 inline-block text-sm font-semibold text-brand underline"
          >
            Escribir al equipo →
          </Link>
        </Card>
      </div>

      <section>
        <h2 className="text-xl font-bold text-ink">Accesos rápidos</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="flex flex-col justify-between p-5">
            <div>
              <span className="text-3xl" aria-hidden="true">
                🌊
              </span>
              <h3 className="mt-3 text-lg font-semibold text-ink">
                Memorias de nuestra costa
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Prueba la demo interactiva de la ludoteca digital.
              </p>
            </div>
            <Link
              href="/mi-cbc/ludoteca/memorias-de-nuestra-costa"
              className={buttonStyles({
                variant: "primary",
                size: "md",
                className: "mt-4",
              })}
            >
              Jugar ahora
            </Link>
          </Card>

          <Card className="flex flex-col justify-between p-5">
            <div>
              <span className="text-3xl" aria-hidden="true">
                📓
              </span>
              <h3 className="mt-3 text-lg font-semibold text-ink">
                Mi Proyecto de Vida
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Escribe tus recuerdos, fortalezas y sueños en tu cuaderno
                privado.
              </p>
            </div>
            <Link
              href="/mi-cbc/proyecto-de-vida"
              className={buttonStyles({
                variant: "secondary",
                size: "md",
                className: "mt-4",
              })}
            >
              Abrir cuaderno
            </Link>
          </Card>

          <Card className="flex flex-col justify-between p-5">
            <div>
              <span className="text-3xl" aria-hidden="true">
                🧭
              </span>
              <h3 className="mt-3 text-lg font-semibold text-ink">
                Mis seis dimensiones y metas
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Revisa tu Plan Individual de Envejecimiento Activo.
              </p>
            </div>
            <Link
              href="/mi-cbc/dimensiones"
              className={buttonStyles({
                variant: "secondary",
                size: "md",
                className: "mt-4",
              })}
            >
              Ver mi plan
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}
