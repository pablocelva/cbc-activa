"use client";

import Link from "next/link";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function GlobalRouteError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="contenido-principal"
      tabIndex={-1}
      className="flex min-h-screen items-center justify-center bg-surface p-6 text-ink"
    >
      <Card role="alert" className="w-full max-w-md p-8 text-center">
        <h1 className="text-2xl font-bold text-ink">
          Ocurrió un problema inesperado
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          No pudimos mostrar esta sección. Puedes intentarlo nuevamente o volver
          al inicio.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button type="button" onClick={() => reset()}>
            Reintentar
          </Button>
          <Link href="/" className={buttonStyles({ variant: "secondary" })}>
            Ir al inicio
          </Link>
        </div>
      </Card>
    </main>
  );
}
