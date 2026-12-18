import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function NotFound() {
  return (
    <main
      id="contenido-principal"
      tabIndex={-1}
      className="flex min-h-screen items-center justify-center bg-surface p-6 text-ink"
    >
      <Card className="w-full max-w-md p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">
          Error 404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-ink">
          Página no encontrada
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          La dirección que buscas no existe o fue movida.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/" className={buttonStyles({ variant: "primary" })}>
            Ir al inicio
          </Link>
          <Link
            href="/admin"
            className={buttonStyles({ variant: "secondary" })}
          >
            Ir al panel
          </Link>
        </div>
      </Card>
    </main>
  );
}
