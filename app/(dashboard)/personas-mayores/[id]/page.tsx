import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { Card } from "@/components/ui/Card";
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
      <div className="flex min-h-[60vh] items-center justify-center">
        <Card className="max-w-md p-8 text-center">
          <h1 className="text-2xl font-bold text-ink">Acceso no autorizado</h1>
          <p className="mt-3 text-ink-muted">
            Tu cuenta no tiene permisos para consultar esta ficha.
          </p>
          <Link
            href="/personas-mayores"
            className="mt-6 inline-block font-semibold text-brand underline hover:text-brand-hover"
          >
            Volver a Personas mayores
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <Link
        href="/personas-mayores"
        className="text-sm font-medium text-brand hover:underline"
      >
        <span aria-hidden="true">←</span> Volver a Personas mayores
      </Link>

      <header className="mt-8 mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">
          CBC Activa · Ficha individual
        </p>

        <h1 className="mt-2 text-3xl font-bold text-ink">
          Ficha de persona mayor
        </h1>

        <p className="mt-3 text-ink-muted">
          Información personal, preferencias y acompañamiento para un
          envejecimiento activo.
        </p>
      </header>

      <Card>
        <h2 className="text-xl font-semibold text-ink">
          Información de la persona mayor
        </h2>

        <p className="mt-4 text-ink-muted">
          En el siguiente paso conectaremos esta ficha con los datos registrados
          en Supabase.
        </p>
      </Card>
    </div>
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
        <div className="p-4">
          <p className="text-ink-muted">Cargando ficha de persona mayor...</p>
        </div>
      }
    >
      <ContenidoFichaPersonaMayor params={params} />
    </Suspense>
  );
}
