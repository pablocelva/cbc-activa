import type { Metadata } from "next";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { MOCK_DIMENSION_NOTES, MOCK_GOALS } from "@/features/portal/mock-data";
import { ACTIVE_DIMENSIONS } from "@/lib/dimensions";

export const metadata: Metadata = { title: "Mis seis dimensiones y PIEA" };

export default function DimensionesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <header>
        <h1 className="text-3xl font-bold text-ink">
          Mis seis dimensiones y mi plan
        </h1>
        <p className="mt-2 max-w-3xl text-base text-ink-muted">
          Vista cualitativa de tu bienestar y de tus metas consensuadas para el
          ciclo actual de 90 días (Plan Individual de Envejecimiento Activo).
        </p>
      </header>

      <Alert variant="info">
        Esta vista <strong>no genera un puntaje global de bienestar ni
        diagnósticos automáticos</strong>. Cada dimensión se mira con respeto a
        tu historia y tus propias prioridades.
      </Alert>

      <section>
        <h2 className="text-2xl font-bold text-ink">Las seis dimensiones</h2>
        <ol className="mt-5 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIVE_DIMENSIONS.map((dim) => (
            <li key={dim.id}>
              <Card className="h-full border-t-4 border-t-brand p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                  Dimensión {dim.order}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {dim.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {dim.shortDescription}
                </p>
                <p className="mt-3 rounded-lg bg-surface p-3 text-xs leading-5 text-ink">
                  <strong>Mi nota:</strong>{" "}
                  {MOCK_DIMENSION_NOTES[dim.id] ?? "Sin nota registrada aún."}
                </p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-ink">
          Mis metas del ciclo (90 días)
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Revisiones sugeridas: días 30, 60 y 90.
        </p>
        <ul className="mt-5 list-none space-y-4">
          {MOCK_GOALS.map((goal) => (
            <li key={goal.id}>
              <Card className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-ink">
                    {goal.title}
                  </h3>
                  <Badge
                    variant={
                      goal.status === "En desarrollo" ? "brand" : "warning"
                    }
                  >
                    {goal.status}
                  </Badge>
                </div>
                <p className="mt-1 text-xs font-semibold text-brand">
                  {goal.dimension}
                </p>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="rounded-lg bg-surface p-3">
                    <dt className="font-medium text-ink-muted">Línea base</dt>
                    <dd className="mt-1 text-ink">{goal.baseline}</dd>
                  </div>
                  <div className="rounded-lg bg-surface p-3">
                    <dt className="font-medium text-ink-muted">
                      Resultado esperado
                    </dt>
                    <dd className="mt-1 text-ink">{goal.expected}</dd>
                  </div>
                </dl>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
