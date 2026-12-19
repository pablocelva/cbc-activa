import type { Metadata } from "next";
import Link from "next/link";
import { PortalGameRunner } from "../_components/PortalGameRunner";

export const metadata: Metadata = {
  title: "Mi ruta por la ciudad",
};

export default function MiRutaPorLaCiudadPage() {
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
        <h1 className="text-3xl font-bold text-ink">Mi ruta por la ciudad</h1>
        <p className="mt-2 text-base leading-7 text-ink-muted">
          Lee las pistas de cada lugar y selecciona las paradas en el orden más
          práctico para completar tu recorrido por Antofagasta.
        </p>
      </header>

      <PortalGameRunner game="ruta" />
    </div>
  );
}
