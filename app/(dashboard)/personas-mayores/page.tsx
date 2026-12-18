"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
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

const PROFILE_STATUS_MAP: Record<
  string,
  { label: string; variant: BadgeVariant }
> = {
  preliminary: { label: "Preliminar", variant: "neutral" },
  pending_activation: { label: "Pendiente de activación", variant: "warning" },
  active: { label: "Activo", variant: "success" },
};

const CONSENT_STATUS_MAP: Record<
  string,
  { label: string; variant: BadgeVariant }
> = {
  pending: { label: "Pendiente", variant: "warning" },
  granted: { label: "Otorgado", variant: "success" },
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
    <div className="mx-auto max-w-6xl">
      <header className="mb-8">
        <Link
          href="/admin"
          className="mb-5 inline-block text-sm font-medium text-brand hover:underline"
        >
          <span aria-hidden="true">←</span> Volver al panel de administración
        </Link>

        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">
          CBC Activa · Administración
        </p>

        <h1 className="text-3xl font-bold text-ink">Personas mayores</h1>

        <p className="mt-2 max-w-2xl text-ink-muted">
          Administra los perfiles, acompaña los procesos de activación y
          facilita la participación de cada persona mayor.
        </p>
      </header>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="rounded-xl p-5">
          <p className="text-sm text-ink-muted">Perfiles registrados</p>
          <p className="mt-2 text-3xl font-bold text-ink">
            {cargando ? "Cargando..." : error ? "—" : personas.length}
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Total de personas mayores
          </p>
        </Card>

        <Card className="rounded-xl p-5">
          <p className="text-sm text-ink-muted">Pendientes de activación</p>
          <p className="mt-2 text-3xl font-bold text-ink">
            {cargando ? "..." : error ? "—" : pendientesCount}
          </p>
          <p className="mt-2 text-sm text-ink-muted">Perfiles en proceso</p>
        </Card>

        <Card className="rounded-xl p-5">
          <p className="text-sm text-ink-muted">Perfiles activos</p>
          <p className="mt-2 text-3xl font-bold text-ink">
            {cargando ? "..." : error ? "—" : activosCount}
          </p>
          <p className="mt-2 text-sm text-ink-muted">Personas participantes</p>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold text-ink">
              Registro de personas mayores
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Crea un perfil para iniciar el acompañamiento.
            </p>
          </div>

          <Link
            href="/personas-mayores/nuevo"
            className={buttonStyles({ variant: "primary", size: "lg" })}
          >
            + Registrar persona mayor
          </Link>
        </div>

        <div className="mt-8">
          {cargando ? (
            <p className="py-8 text-center text-ink-muted">
              Cargando perfiles...
            </p>
          ) : error ? (
            <Alert variant="danger" className="text-center">
              {error}
            </Alert>
          ) : personas.length === 0 ? (
            <p className="py-8 text-center text-ink-muted">
              Todavía no hay personas mayores registradas.
            </p>
          ) : (
            <ul className="list-none space-y-3">
              {personas.map((persona) => {
                const profileStatus = PROFILE_STATUS_MAP[
                  persona.profile_status
                ] ?? { label: "Inactivo", variant: "neutral" as const };
                const consentStatus = CONSENT_STATUS_MAP[
                  persona.consent_status
                ] ?? { label: "Revocado", variant: "danger" as const };

                return (
                  <li
                    key={persona.id}
                    className="rounded-xl border border-border bg-surface p-4"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <h3 className="text-base font-semibold text-ink">
                          {persona.first_name} {persona.last_name}
                        </h3>
                        {persona.preferred_name && (
                          <p className="mt-1 text-sm text-ink-muted">
                            Nombre preferido: {persona.preferred_name}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Badge variant={profileStatus.variant}>
                          Estado: {profileStatus.label}
                        </Badge>
                        <Badge variant={consentStatus.variant}>
                          Consentimiento: {consentStatus.label}
                        </Badge>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </Card>
    </div>
  );
}
