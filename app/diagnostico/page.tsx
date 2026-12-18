import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { Alert } from "@/components/ui/Alert";
import { Card } from "@/components/ui/Card";
import { requireRole } from "@/features/auth/queries";
import { siteConfig } from "@/lib/site-config";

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

  const { user, membership, error: queryError } = await requireRole(["admin"]);

  if (!membership) {
    redirect("/admin");
  }

  const institution = membership.institution;

  return (
    <main
      id="contenido-principal"
      tabIndex={-1}
      className="min-h-screen bg-surface p-8"
    >
      <Card className="mx-auto max-w-xl p-8">
        <h1 className="mb-6 text-2xl font-bold text-ink">
          Diagnóstico {siteConfig.brandName}
        </h1>

        <section className="mb-5 rounded-xl bg-surface-muted p-4">
          <h2 className="font-semibold text-ink">1. Sesión de administrador</h2>
          <div className="mt-2 text-success-ink">
            <p>Sesión autenticada con rol administrador.</p>
            <p className="text-sm">Correo: {user.email}</p>
          </div>
        </section>

        <section className="rounded-xl bg-surface-muted p-4">
          <h2 className="font-semibold text-ink">2. Acceso a institución</h2>

          {queryError ? (
            <Alert variant="danger" className="mt-2">
              No se pudo consultar la institución. Revisa los logs del servidor.
            </Alert>
          ) : institution ? (
            <div className="mt-2 text-success-ink">
              <p>Acceso autorizado a la institución.</p>
              <p>Nombre: {institution.name}</p>
              <p>Identificador: {institution.slug}</p>
              {institution.status && <p>Estado: {institution.status}</p>}
            </div>
          ) : (
            <Alert variant="warning" className="mt-2">
              La consulta funcionó, pero no se encontró la institución asociada.
            </Alert>
          )}
        </section>

        <p className="mt-6 text-sm text-ink-muted">
          Disponible únicamente en entorno de desarrollo para administradores.
        </p>
      </Card>
    </main>
  );
}
