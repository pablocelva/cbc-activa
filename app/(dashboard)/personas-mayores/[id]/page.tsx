import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Alert } from "@/components/ui/Alert";
import { UnauthorizedState } from "@/features/auth/components/UnauthorizedState";
import { requireRole } from "@/features/auth/queries";
import { SeniorDetailCard } from "@/features/seniors/components/SeniorDetailCard";
import { getSeniorById } from "@/features/seniors/queries";
import { siteConfig } from "@/lib/site-config";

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

  const { membership } = await requireRole(["admin", "professional"]);

  if (!membership) {
    return (
      <UnauthorizedState
        message="Tu cuenta no tiene permisos para consultar esta ficha."
        backHref="/personas-mayores"
        backLabel="Volver a Personas mayores"
      />
    );
  }

  const { senior, error } = await getSeniorById({
    institutionId: membership.institutionId,
    id,
  });

  if (error) {
    return (
      <Alert variant="danger">
        No se pudo cargar la ficha en este momento. Inténtalo nuevamente.
      </Alert>
    );
  }

  if (!senior) {
    notFound();
  }

  return <SeniorDetailCard senior={senior} />;
}

export default function FichaPersonaMayorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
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
          {siteConfig.brandName} · Ficha individual
        </p>

        <h1 className="mt-2 text-3xl font-bold text-ink">
          Ficha de persona mayor
        </h1>

        <p className="mt-3 text-ink-muted">
          Información personal, preferencias y acompañamiento para un
          envejecimiento activo.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="p-4">
            <p className="text-ink-muted">Cargando ficha de persona mayor...</p>
          </div>
        }
      >
        <ContenidoFichaPersonaMayor params={params} />
      </Suspense>
    </div>
  );
}
