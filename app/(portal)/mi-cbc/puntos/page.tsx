import type { Metadata } from "next";
import { Alert } from "@/components/ui/Alert";
import { PointsDashboard } from "@/features/portal/components/PointsDashboard";
import {
  DEMO_POINTS_COMPLETION,
  DEMO_POINTS_WIN_BONUS,
} from "@/features/portal/demo-store";

export const metadata: Metadata = { title: "Mis puntos y canjes" };

export default function PuntosYCanjesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">Mis puntos y canjes</h1>
        <p className="mt-2 text-base leading-7 text-ink-muted">
          Reconocimiento a tu participación: sumas{" "}
          <strong>{DEMO_POINTS_COMPLETION} puntos</strong> por completar una
          partida y <strong>+{DEMO_POINTS_WIN_BONUS} puntos</strong> adicionales
          al ganarla (sin duplicaciones por la misma sesión).
        </p>
      </header>

      <PointsDashboard />

      <Alert variant="info">
        Los puntos reconocen tu participación,{" "}
        <strong>no son un indicador clínico</strong> ni condicionan el acceso a
        prestaciones esenciales.
      </Alert>
    </div>
  );
}
