import Link from "next/link";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

async function ContenidoFichaPersonaMayor({
  id,
}: {
  id: string;
}) {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }
  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/personas-mayores"
          className="text-sm font-medium text-teal-700 hover:underline"
        >
          ← Volver a Personas mayores
        </Link>

        <header className="mt-8 mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
            CBC Activa · Ficha individual
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Ficha de persona mayor
          </h1>

          <p className="mt-3 text-gray-600">
            Información personal, preferencias y acompañamiento
            para un envejecimiento activo.
          </p>
        </header>

        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Información de la persona mayor
          </h2>

          <p className="mt-4 text-gray-600">
            En el siguiente paso conectaremos esta ficha con
            los datos registrados en Supabase.
          </p>
        </section>

      </div>
    </main>
  );
}
export default async function FichaPersonaMayorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-gray-50 p-10">
          <p className="text-gray-600">
            Cargando ficha de persona mayor...
          </p>
        </main>
      }
    >
      <ContenidoFichaPersonaMayor id={id} />
    </Suspense>
  );
}