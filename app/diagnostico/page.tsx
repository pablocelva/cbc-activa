
export const instant = false;

import { createClient } from "@/lib/supabase/server";

export default async function DiagnosticoPage() {
  const supabase = await createClient();

  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  const { data: institutions, error: queryError } = await supabase
    .from("institutions")
    .select("id, name, slug, status")
    .eq("slug", "cbc");

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">
          Diagnóstico CBC Activa
        </h1>

        <section className="mb-5 rounded-lg bg-gray-50 p-4">
          <h2 className="font-semibold text-gray-900">
            1. Sesión de usuario
          </h2>

          {authError || !user ? (
            <p className="mt-2 text-red-700">
              No se reconoce una sesión autenticada.
            </p>
          ) : (
            <div className="mt-2 text-green-800">
              <p>Sesión autenticada correctamente.</p>
              <p className="text-sm">Correo: {user.email}</p>
              <p className="break-all text-xs">ID: {user.id}</p>
            </div>
          )}
        </section>

        <section className="rounded-lg bg-gray-50 p-4">
          <h2 className="font-semibold text-gray-900">
            2. Acceso a institución CBC
          </h2>

          {queryError ? (
            <p className="mt-2 text-red-700">
              Error de consulta: {queryError.message}
            </p>
          ) : institutions && institutions.length > 0 ? (
            <div className="mt-2 text-green-800">
              <p>Acceso autorizado a la institución.</p>
              <p>Nombre: {institutions[0].name}</p>
              <p>Identificador: {institutions[0].slug}</p>
              <p>Estado: {institutions[0].status}</p>
            </div>
          ) : (
            <p className="mt-2 text-amber-700">
              La consulta funcionó, pero no encontró la institución CBC.
            </p>
          )}
        </section>

        <p className="mt-6 text-sm text-gray-500">
          Diagnóstico técnico temporal. No utilizar como panel de producción.
        </p>
      </div>
    </main>
  );
}
