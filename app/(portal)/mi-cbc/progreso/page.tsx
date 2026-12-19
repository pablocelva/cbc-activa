import type { Metadata } from "next";
import { Alert } from "@/components/ui/Alert";
import { Card } from "@/components/ui/Card";
import { ProgressOverview } from "@/features/portal/components/ProgressOverview";
import { MOCK_GOALS, MOCK_PARTICIPANT } from "@/features/portal/mock-data";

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

      <ProgressOverview />

      <Alert variant="info">
        Estos registros muestran tu participación y seguimiento de metas
        personales, <strong>no puntuaciones clínicas</strong>.
      </Alert>
    </div>
  );
}
