import type { Metadata } from "next";
import { LifeProjectNotebook } from "@/features/portal/components/LifeProjectNotebook";

export const metadata: Metadata = { title: "Mi Proyecto de Vida" };

export default function ProyectoDeVidaPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-ink">Mi Proyecto de Vida</h1>
        <p className="mt-2 max-w-3xl text-base text-ink-muted">
          Tu cuaderno personal digital para registrar recuerdos, fortalezas,
          intereses, sueños y reflexiones. Escribe solo lo que quieras y a tu
          ritmo.
        </p>
      </header>

      <LifeProjectNotebook />
    </div>
  );
}
