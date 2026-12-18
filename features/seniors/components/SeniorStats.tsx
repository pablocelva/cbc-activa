import { Card } from "@/components/ui/Card";
import type { SeniorCounts } from "../types";

export function SeniorStats({ counts }: { counts: SeniorCounts | null }) {
  return (
    <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card className="rounded-xl p-5">
        <p className="text-sm text-ink-muted">Perfiles registrados</p>
        <p className="mt-2 text-3xl font-bold text-ink">
          {counts ? counts.total : "—"}
        </p>
        <p className="mt-2 text-sm text-ink-muted">Total de personas mayores</p>
      </Card>

      <Card className="rounded-xl p-5">
        <p className="text-sm text-ink-muted">Pendientes de activación</p>
        <p className="mt-2 text-3xl font-bold text-ink">
          {counts ? counts.pending : "—"}
        </p>
        <p className="mt-2 text-sm text-ink-muted">Perfiles en proceso</p>
      </Card>

      <Card className="rounded-xl p-5">
        <p className="text-sm text-ink-muted">Perfiles activos</p>
        <p className="mt-2 text-3xl font-bold text-ink">
          {counts ? counts.active : "—"}
        </p>
        <p className="mt-2 text-sm text-ink-muted">Personas participantes</p>
      </Card>
    </div>
  );
}
