"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type PersonaMayor = {
  id: string;
  first_name: string;
  last_name: string;
  preferred_name: string | null;
  birth_date: string;
  profile_status: string;
  consent_status: string;
};

const PROFILE_STATUS_LABELS: Record<string, string> = {
  preliminary: "Preliminar",
  pending_activation: "Pendiente de activación",
  active: "Activo",
};

const CONSENT_STATUS_LABELS: Record<string, string> = {
  pending: "Pendiente",
  granted: "Otorgado",
};

export default function PersonasMayoresPage() {
  const [personas, setPersonas] = useState<PersonaMayor[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let activo = true;

    async function cargarPersonas() {
      setCargando(true);
      setError(null);

      const supabase = createClient();

      const { data: usuario, error: errorUsuario } =
        await supabase.auth.getUser();

      if (errorUsuario || !usuario.user) {
        if (activo) {
          setError("Debes iniciar sesión para consultar los perfiles.");
          setCargando(false);
        }
        return;
      }

      const { data: membresias, error: errorMembresias } = await supabase
        .from("institution_memberships")
        .select("institution_id")
        .eq("user_id", usuario.user.id)
        .eq("membership_status", "active")
        .in("role", ["admin", "professional"]);

      if (errorMembresias || !membresias || membresias.length !== 1) {
        if (activo) {
          setError("No se pudo identificar una institución autorizada.");
          setCargando(false);
        }
        return;
      }

      const { data, error: errorConsulta } = await supabase
        .from("senior_profiles")
        .select(
          "id, first_name, last_name, preferred_name, birth_date, profile_status, consent_status"
        )
        .eq("institution_id", membresias[0].institution_id)
        .order("created_at", { ascending: false });

      if (!activo) return;

      if (errorConsulta) {
        setError("No se pudieron cargar los perfiles.");
      } else {
        setPersonas(data ?? []);
      }

      setCargando(false);
    }

    cargarPersonas();

    return () => {
      activo = false;
    };
  }, []);

  const pendientesCount = personas.filter(
    (persona) =>
      persona.profile_status === "preliminary" ||
      persona.profile_status === "pending_activation"
  ).length;

  const activosCount = personas.filter(
    (persona) => persona.profile_status === "active"
  ).length;

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <main
        id="contenido-principal"
        tabIndex={-1}
        className="flex-1 p-6 md:p-10"
      >
        <div className="mx-auto max-w-6xl">
          <header className="mb-8">
            <Link
              href="/admin"
              className="mb-5 inline-block text-sm font-medium text-teal-800 hover:underline"
            >
              <span aria-hidden="true">←</span> Volver al panel de administración
            </Link>

            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-teal-800">
              CBC Activa · Administración
            </p>

            <h1 className="text-3xl font-bold text-gray-900">
              Personas mayores
            </h1>

            <p className="mt-2 max-w-2xl text-gray-700">
              Administra los perfiles, acompaña los procesos de activación y
              facilita la participación de cada persona mayor.
            </p>
          </header>

          <section
            aria-label="Resumen de perfiles"
            className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="text-sm text-gray-600">Perfiles registrados</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {cargando ? "Cargando..." : error ? "—" : personas.length}
              </p>
              <p className="mt-2 text-sm text-gray-600">
                Total de personas mayores
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="text-sm text-gray-600">Pendientes de activación</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {cargando ? "..." : error ? "—" : pendientesCount}
              </p>
              <p className="mt-2 text-sm text-gray-600">Perfiles en proceso</p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="text-sm text-gray-600">Perfiles activos</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {cargando ? "..." : error ? "—" : activosCount}
              </p>
              <p className="mt-2 text-sm text-gray-600">
                Personas participantes
              </p>
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Registro de personas mayores
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Crea un perfil para iniciar el acompañamiento.
                </p>
              </div>

              <Link
                href="/personas-mayores/nuevo"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
              >
                + Registrar persona mayor
              </Link>
            </div>

            <div className="mt-8">
              {cargando ? (
                <p className="py-8 text-center text-gray-600">
                  Cargando perfiles...
                </p>
              ) : error ? (
                <p role="alert" className="py-8 text-center text-red-700">
                  {error}
                </p>
              ) : personas.length === 0 ? (
                <p className="py-8 text-center text-gray-600">
                  Todavía no hay personas mayores registradas.
                </p>
              ) : (
                <ul className="list-none space-y-3">
                  {personas.map((persona) => (
                    <li
                      key={persona.id}
                      className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                    >
                      <h3 className="font-semibold text-gray-900">
                        {persona.first_name} {persona.last_name}
                      </h3>

                      {persona.preferred_name && (
                        <p className="mt-1 text-sm text-gray-700">
                          Nombre preferido: {persona.preferred_name}
                        </p>
                      )}

                      <p className="mt-2 text-sm text-gray-700">
                        Estado:{" "}
                        {PROFILE_STATUS_LABELS[persona.profile_status] ??
                          "Inactivo"}
                      </p>

                      <p className="mt-1 text-sm text-gray-700">
                        Consentimiento:{" "}
                        {CONSENT_STATUS_LABELS[persona.consent_status] ??
                          "Revocado"}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="px-6 py-6 text-center text-xs text-gray-600">
        CBC Activa · Centro de Bienestar Cerebral
      </footer>
    </div>
  );
}
