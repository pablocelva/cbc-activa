import type { Metadata } from "next";
import Link from "next/link";
import { PortalGameRunner } from "../_components/PortalGameRunner";

export const metadata: Metadata = {
  title: "Memorias de nuestra costa",
};

export default function MemoriasDeNuestraCostaPage() {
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
        <h1 className="text-3xl font-bold text-ink">
          Memorias de nuestra costa
        </h1>
        <p className="mt-2 text-base text-ink-muted">
          Descubre dos cartas a la vez para encontrar cada par de la costa
          nortina. Puedes jugar con clic, toque o teclado.
        </p>
      </header>

      <PortalGameRunner game="memorias" />
    </div>
  );
}
