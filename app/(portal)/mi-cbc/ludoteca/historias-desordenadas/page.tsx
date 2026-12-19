import type { Metadata } from "next";
import Link from "next/link";
import { PortalGameRunner } from "../_components/PortalGameRunner";

export const metadata: Metadata = {
  title: "Historias desordenadas",
};

export default function HistoriasDesordenadasPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          href="/mi-cbc/ludoteca"
          className="text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand-hover"
        >
          Volver a la Ludoteca
        </Link>
      </div>

      <header>
        <h1 className="text-3xl font-bold text-ink">Historias desordenadas</h1>
        <p className="mt-2 text-base leading-7 text-ink-muted">
          Usa los botones Subir y Bajar para devolverle su secuencia natural al
          relato. Puedes comprobar tu avance o pedir una pista en cualquier
          momento.
        </p>
      </header>

      <PortalGameRunner game="historias" />
    </div>
  );
}
