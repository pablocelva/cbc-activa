"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getDemoTotalPoints } from "../demo-store";
import { useDemoPortal } from "../hooks/useDemoPortal";
import { MOCK_REWARDS } from "../mock-data";

const RECOGNITION_THRESHOLD = 100;

export function PointsDashboard() {
  const { state, resetDemo } = useDemoPortal();
  const total = getDemoTotalPoints(state.ledger);
  const progress = Math.min(
    100,
    Math.round((total / RECOGNITION_THRESHOLD) * 100)
  );

  return (
    <div className="space-y-8">
      <Card className="border-l-4 border-l-brand p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-ink-muted">
              Saldo actual (guardado en este navegador)
            </p>
            <p className="mt-1 font-heading text-4xl font-bold text-brand">
              {total} pts
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/mi-cbc/ludoteca"
              className={buttonStyles({ variant: "primary", size: "md" })}
            >
              Sumar puntos jugando
            </Link>
            <Button variant="secondary" size="md" onClick={resetDemo}>
              Reiniciar ejemplo
            </Button>
          </div>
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
          <h2 className="text-xl font-bold text-ink">Historial reciente</h2>
          <ul className="mt-4 list-none divide-y divide-border border-y border-border bg-surface-card px-4">
            {state.ledger.map((entry) => (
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
    </div>
  );
}
