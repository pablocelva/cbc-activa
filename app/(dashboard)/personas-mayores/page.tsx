import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { UnauthorizedState } from "@/features/auth/components/UnauthorizedState";
import { requireRole } from "@/features/auth/queries";
import { SeniorList } from "@/features/seniors/components/SeniorList";
import { SeniorSearchForm } from "@/features/seniors/components/SeniorSearchForm";
import { SeniorStats } from "@/features/seniors/components/SeniorStats";
import { getSeniorsCounts, getSeniorsList } from "@/features/seniors/queries";
import { siteConfig } from "@/lib/site-config";

type SearchParams = Promise<{ q?: string | string[]; page?: string | string[] }>;

function readSingleParam(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

async function SeniorsPageContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  await connection();

  const { membership } = await requireRole(["admin", "professional"]);

  if (!membership) {
    return (
      <UnauthorizedState
        message="No se pudo identificar una institución autorizada para consultar los perfiles."
        backHref="/admin"
        backLabel="Volver al panel"
      />
    );
  }

  const resolvedParams = await searchParams;
  const query = readSingleParam(resolvedParams.q).trim();
  const parsedPage = Number.parseInt(readSingleParam(resolvedParams.page), 10);
  const page = Number.isFinite(parsedPage) && parsedPage >= 1 ? parsedPage : 1;

  const [{ counts }, list] = await Promise.all([
    getSeniorsCounts(membership.institutionId),
    getSeniorsList({ institutionId: membership.institutionId, query, page }),
  ]);

  const canCreate = membership.role === "admin";

  return (
    <>
      <SeniorStats counts={counts} />

      <Card>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold text-ink">
              Registro de personas mayores
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              {canCreate
                ? "Crea un perfil para iniciar el acompañamiento o consulta una ficha existente."
                : "Consulta las fichas de las personas mayores de tu institución."}
            </p>
          </div>

          {canCreate && (
            <Link
              href="/personas-mayores/nuevo"
              className={buttonStyles({ variant: "primary", size: "lg" })}
            >
              + Registrar persona mayor
            </Link>
          )}
        </div>

        <SeniorSearchForm initialQuery={query} />

        <SeniorList
          items={list.items}
          error={list.error}
          query={query}
          page={list.page}
          totalPages={list.totalPages}
        />
      </Card>
    </>
  );
}

export default function PersonasMayoresPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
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
          {siteConfig.brandName} · Administración
        </p>

        <h1 className="text-3xl font-bold text-ink">Personas mayores</h1>

        <p className="mt-2 max-w-2xl text-ink-muted">
          Administra los perfiles, acompaña los procesos de activación y
          facilita la participación de cada persona mayor.
        </p>
      </header>

      <Suspense
        fallback={
          <Card>
            <p className="py-8 text-center text-ink-muted">
              Cargando perfiles...
            </p>
          </Card>
        }
      >
        <SeniorsPageContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
