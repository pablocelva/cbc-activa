import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { Card } from "@/components/ui/Card";
import { UnauthorizedState } from "@/features/auth/components/UnauthorizedState";
import { requireRole } from "@/features/auth/queries";
import { SeniorForm } from "@/features/seniors/components/SeniorForm";
import { createSeniorAction } from "./actions";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Registrar persona mayor",
  robots: { index: false, follow: false },
};

async function NuevoPerfilContent() {
  await connection();

  const { membership } = await requireRole(["admin"]);

  if (!membership) {
    return (
      <UnauthorizedState
        message="Solo los administradores pueden registrar nuevos perfiles de personas mayores."
        backHref="/personas-mayores"
        backLabel="Volver a personas mayores"
      />
    );
  }

  return <SeniorForm action={createSeniorAction} />;
}

export default function NuevoPerfilPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/personas-mayores"
        className="mb-6 inline-block text-sm font-medium text-brand hover:underline"
      >
        <span aria-hidden="true">←</span> Volver a personas mayores
      </Link>

      <header className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">
          {siteConfig.brandName} · Registro
        </p>
        <h1 className="text-3xl font-bold text-ink">
          Registrar persona mayor
        </h1>
        <p className="mt-2 text-ink-muted">
          Completa los datos básicos para preparar su perfil de participación.
        </p>
      </header>

      <Suspense
        fallback={
          <Card>
            <p className="py-8 text-center text-ink-muted">
              Cargando formulario...
            </p>
          </Card>
        }
      >
        <NuevoPerfilContent />
      </Suspense>
    </div>
  );
}
