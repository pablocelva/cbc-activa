import type { Metadata } from "next";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  MOCK_GOALS,
  MOCK_PARTICIPANT,
  MOCK_RECENT_ACTIVITIES,
} from "@/features/portal/mock-data";

export const metadata: Metadata = { title: "Mi progreso" };

export default function MiProgresoPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-ink">Mi progreso</h1>
        <p className="mt-2 max-w-3xl text-base text-ink-muted">
          Observa cómo avanzas respecto a tu propia línea base. Aquí{" "}
          <strong>no existen rankings</strong> ni comparaciones con otras
          personas.
        </p>
      </header>

      <div className="grid gap-4 @xl:grid-cols-3">
        <Card className="p-5">
          <p className="text-sm text-ink-muted">Ciclo PIEA</p>
          <p className="mt-2 font-heading text-2xl font-bold text-ink">
            Día {MOCK_PARTICIPANT.cycleDay} / {MOCK_PARTICIPANT.cycleTotalDays}
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-ink-muted">Metas activas</p>
          <p className="mt-2 font-heading text-2xl font-bold text-ink">
            {MOCK_GOALS.length}
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-ink-muted">Próxima revisión</p>
          <p className="mt-2 font-heading text-2xl font-bold text-ink">
            Día {MOCK_PARTICIPANT.nextReviewDay}
          </p>
        </Card>
      </div>

      <section>
        <h2 className="text-xl font-bold text-ink">Actividades recientes</h2>
        <ul className="mt-4 list-none space-y-3">
          {MOCK_RECENT_ACTIVITIES.map((item) => (
            <li key={item.id}>
              <Card className="flex flex-wrap items-center justify-between gap-2 p-4">
                <div>
                  <p className="font-semibold text-ink">{item.title}</p>
                  <p className="text-sm text-ink-muted">{item.note}</p>
                </div>
                <Badge variant="neutral">{item.date}</Badge>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <Alert variant="info">
        Estos registros reflejan participación y cumplimiento de metas
        personales, <strong>no puntuaciones clínicas</strong>.
      </Alert>
    </div>
  );
}
