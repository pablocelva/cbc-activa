import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Ficha de persona mayor",
  robots: { index: false, follow: false },
};

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function ContenidoFichaPersonaMayor({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();

  const { id } = await params;

  if (!UUID_REGEX.test(id)) {
    notFound();
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: memberships } = await supabase
    .from("institution_memberships")
    .select("institution_id")
    .eq("user_id", user.id)
    .eq("membership_status", "active")
    .in("role", ["admin", "professional"])
    .limit(1);

  if (!memberships || memberships.length === 0) {
    return (
      <main
        id="contenido-principal"
        tabIndex={-1}
        className="flex min-h-screen items-center justify-center bg-gray-50 p-6"
      >
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">
            Acceso no autorizado
          </h1>
          <p className="mt-3 text-gray-600">
            Tu cuenta no tiene permisos para consultar esta ficha.
          </p>
          <Link
            href="/personas-mayores"
            className="mt-6 inline-block font-semibold text-teal-700 hover:underline"
          >
            Volver a Personas mayores
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main
      id="contenido-principal"
      tabIndex={-1}
      className="min-h-screen bg-gray-50 p-6 md:p-10"
    >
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
            Información personal, preferencias y acompañamiento para un
            envejecimiento activo.
          </p>
        </header>

        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Información de la persona mayor
          </h2>

          <p className="mt-4 text-gray-600">
            En el siguiente paso conectaremos esta ficha con los datos
            registrados en Supabase.
          </p>
        </section>
      </div>
    </main>
  );
}

export default function FichaPersonaMayorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main
          id="contenido-principal"
          tabIndex={-1}
          className="min-h-screen bg-gray-50 p-10"
        >
          <p className="text-gray-600">
            Cargando ficha de persona mayor...
          </p>
        </main>
      }
    >
      <ContenidoFichaPersonaMayor params={params} />
    </Suspense>
  );
}
