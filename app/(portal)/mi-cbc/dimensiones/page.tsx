import type { Metadata } from "next";
import { Accordion } from "@/components/ui/Accordion";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { MOCK_DIMENSION_NOTES, MOCK_GOALS } from "@/features/portal/mock-data";
import { ACTIVE_DIMENSIONS } from "@/lib/dimensions";

export const metadata: Metadata = { title: "Mis seis dimensiones y PIEA" };

export default function DimensionesPage() {
  const dimensionItems = ACTIVE_DIMENSIONS.map((dim, index) => ({
    id: dim.id,
    meta: `Dimensión ${dim.order}`,
    title: dim.name,
    defaultOpen: index === 0,
    content: (
      <div className="space-y-3">
        <p>{dim.shortDescription}</p>
        <p className="border-l-2 border-brand pl-3.5 text-sm text-ink">
          <strong>Mi nota:</strong>{" "}
          {MOCK_DIMENSION_NOTES[dim.id] ?? "Sin nota registrada aún."}
        </p>
      </div>
    ),
  }));

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">
          Mis seis dimensiones y mi plan
        </h1>
        <p className="mt-2 text-base leading-7 text-ink-muted">
          Vista cualitativa de tu bienestar y de tus metas consensuadas para el
          ciclo actual de 90 días (Plan Individual de Envejecimiento Activo).
        </p>
      </header>

      <Alert variant="info">
        Esta vista{" "}
        <strong>
          no genera un puntaje global de bienestar ni diagnósticos automáticos
        </strong>
        . Cada dimensión se mira con respeto a tu historia y tus propias
        prioridades.
      </Alert>

      <section>
        <h2 className="text-2xl font-bold text-ink">Las seis dimensiones</h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          Abre cada dimensión para revisar su enfoque y tus notas personales.
        </p>
        <div className="mt-5 bg-surface-card px-5">
          <Accordion items={dimensionItems} groupName="mi-dimensiones" />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-ink">
          Mis metas del ciclo (90 días)
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          Revisiones sugeridas: días 30, 60 y 90.
        </p>

        <ul className="mt-5 list-none divide-y divide-border border-y border-border bg-surface-card px-5">
          {MOCK_GOALS.map((goal) => (
            <li key={goal.id} className="py-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-ink">{goal.title}</h3>
                  <p className="mt-0.5 text-sm font-medium text-brand">
                    {goal.dimension}
                  </p>
                </div>
                <Badge
                  variant={
                    goal.status === "En desarrollo" ? "brand" : "warning"
                  }
                >
                  {goal.status}
                </Badge>
              </div>

              <dl className="mt-4 grid gap-4 border-t border-border/70 pt-3.5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-ink-muted">Línea base</dt>
                  <dd className="mt-1 text-ink">{goal.baseline}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-muted">
                    Resultado esperado
                  </dt>
                  <dd className="mt-1 text-ink">{goal.expected}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
