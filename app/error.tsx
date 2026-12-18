"use client";

import Link from "next/link";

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
      className="flex min-h-screen items-center justify-center bg-[#FAF8F3] p-6 text-[#26332C]"
    >
      <div
        role="alert"
        className="w-full max-w-md rounded-2xl border border-[#E5E2D8] bg-white p-8 text-center shadow-sm"
      >
        <h1 className="text-2xl font-bold text-[#26332C]">
          Ocurrió un problema inesperado
        </h1>
        <p className="mt-3 text-base text-[#4A5951]">
          No pudimos mostrar esta sección. Puedes intentarlo nuevamente o volver
          al inicio.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#335242] px-5 py-3 text-sm font-semibold text-white hover:bg-[#274033]"
          >
            Reintentar
          </button>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-gray-400 bg-white px-5 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
          >
            Ir al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
