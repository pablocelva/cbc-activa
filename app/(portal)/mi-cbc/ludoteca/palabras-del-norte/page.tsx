import type { Metadata } from "next";
import Link from "next/link";
import { PortalGameRunner } from "../_components/PortalGameRunner";

export const metadata: Metadata = {
  title: "Palabras del norte",
};

export default function PalabrasDelNortePage() {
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
        <h1 className="text-3xl font-bold text-ink">Palabras del norte</h1>
        <p className="mt-2 text-base leading-7 text-ink-muted">
          Lee la pista y ordena las letras para descubrir palabras, lugares y
          recuerdos del Norte Grande. Sin reloj y con pistas disponibles.
        </p>
      </header>

      <PortalGameRunner game="palabras" />
    </div>
  );
}
