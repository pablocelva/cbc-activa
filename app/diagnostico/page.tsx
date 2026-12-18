import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export const metadata: Metadata = {
  title: "Diagnóstico",
  robots: { index: false, follow: false },
};

export default async function DiagnosticoPage() {
  await connection();

  if (process.env.NODE_ENV === "production") {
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

  const { data: membership } = await supabase
    .from("institution_memberships")
    .select("institution_id")
    .eq("user_id", user.id)
    .eq("role", "admin")
    .eq("membership_status", "active")
    .maybeSingle();

  if (!membership) {
    redirect("/admin");
  }

  const { data: institution, error: queryError } = await supabase
    .from("institutions")
    .select("name, slug, status")
    .eq("id", membership.institution_id)
    .maybeSingle();

  if (queryError) {
    console.error("[diagnostico] Error consultando institución:", queryError.code);
  }

  return (
    <main
      id="contenido-principal"
      tabIndex={-1}
      className="min-h-screen bg-gray-50 p-8"
    >
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">
          Diagnóstico CBC Activa
        </h1>

        <section className="mb-5 rounded-lg bg-gray-50 p-4">
          <h2 className="font-semibold text-gray-900">
            1. Sesión de administrador
          </h2>
          <div className="mt-2 text-green-800">
            <p>Sesión autenticada con rol administrador.</p>
            <p className="text-sm">Correo: {user.email}</p>
          </div>
        </section>

        <section className="rounded-lg bg-gray-50 p-4">
          <h2 className="font-semibold text-gray-900">
            2. Acceso a institución
          </h2>

          {queryError ? (
            <p role="alert" className="mt-2 text-red-700">
              No se pudo consultar la institución. Revisa los logs del servidor.
            </p>
          ) : institution ? (
            <div className="mt-2 text-green-800">
              <p>Acceso autorizado a la institución.</p>
              <p>Nombre: {institution.name}</p>
              <p>Identificador: {institution.slug}</p>
              <p>Estado: {institution.status}</p>
            </div>
          ) : (
            <p className="mt-2 text-amber-800">
              La consulta funcionó, pero no se encontró la institución asociada.
            </p>
          )}
        </section>

        <p className="mt-6 text-sm text-gray-600">
          Disponible únicamente en entorno de desarrollo para administradores.
        </p>
      </div>
    </main>
  );
}
