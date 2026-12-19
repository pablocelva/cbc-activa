import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  POINTS_PER_COMPLETION,
  POINTS_PER_WIN_BONUS,
  RECOGNITION_THRESHOLD,
  getProgressToThreshold,
  getTotalPoints,
} from "@/features/games/points";
import { MOCK_POINTS_LEDGER, MOCK_REWARDS } from "@/features/portal/mock-data";

export const metadata: Metadata = { title: "Mis puntos y canjes" };

export default function PuntosYCanjesPage() {
  const total = getTotalPoints(MOCK_POINTS_LEDGER);
  const progress = getProgressToThreshold(total);

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">Mis puntos y canjes</h1>
        <p className="mt-2 text-base leading-7 text-ink-muted">
          Reconocimiento a tu participación: sumas{" "}
          <strong>{POINTS_PER_COMPLETION} puntos</strong> por completar una
          partida y <strong>+{POINTS_PER_WIN_BONUS} puntos</strong> adicionales
          al ganarla (sin duplicaciones por la misma sesión).
        </p>
      </header>

      <Card className="border-l-4 border-l-brand p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-ink-muted">
              Saldo actual (ejemplo)
            </p>
            <p className="mt-1 font-heading text-4xl font-bold text-brand">
              {total} pts
            </p>
          </div>
          <Link
            href="/mi-cbc/ludoteca/memorias-de-nuestra-costa"
            className={buttonStyles({ variant: "primary", size: "md" })}
          >
            Sumar puntos jugando
          </Link>
        </div>

        <div className="mt-5">
          <div className="flex justify-between text-xs font-medium text-ink-muted">
            <span>Progreso hacia primer reconocimiento</span>
            <span>
              {total} / {RECOGNITION_THRESHOLD} pts ({progress}%)
            </span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </Card>

      <div className="grid gap-8 @xl:grid-cols-2">
        <section>
          <h2 className="text-xl font-bold text-ink">Historial de ejemplo</h2>
          <ul className="mt-4 list-none divide-y divide-border border-y border-border bg-surface-card px-4">
            {MOCK_POINTS_LEDGER.map((entry) => (
              <li
                key={entry.sessionId}
                className="flex items-center justify-between gap-3 py-3.5"
              >
                <span className="text-sm text-ink">{entry.label}</span>
                <Badge variant="success">+{entry.points} pts</Badge>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Vitrina de canjes</h2>
          <ul className="mt-4 list-none divide-y divide-border border-y border-border bg-surface-card px-4">
            {MOCK_REWARDS.map((reward) => (
              <li
                key={reward.id}
                className="flex items-center justify-between gap-3 py-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {reward.title}
                  </p>
                  <p className="text-xs text-ink-muted">{reward.status}</p>
                </div>
                <Badge variant="neutral">{reward.points} pts</Badge>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Alert variant="info">
        Los puntos reconocen tu participación,{" "}
        <strong>no son un indicador clínico</strong> ni condicionan el acceso a
        prestaciones esenciales.
      </Alert>
    </div>
  );
}
