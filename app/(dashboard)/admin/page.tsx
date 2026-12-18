export const instant = false;

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Panel de administración",
  robots: { index: false, follow: false },
};

const sections = [
  {
    id: "personas",
    symbol: "🌱",
    title: "Personas mayores",
    description: "Perfiles, preferencias y participación.",
    href: "/personas-mayores",
  },
  {
    id: "profesionales",
    symbol: "🤝",
    title: "Profesionales",
    description: "Equipo de trabajo y asignaciones.",
  },
  {
    id: "familias",
    symbol: "💚",
    title: "Familias y cuidadores",
    description: "Vínculos, invitaciones y autorizaciones.",
  },
  {
    id: "usuarios",
    symbol: "🔐",
    title: "Usuarios y permisos",
    description: "Roles y accesos a la plataforma.",
  },
  {
    id: "configuracion",
    symbol: "⚙️",
    title: "Configuración",
    description: "Información de la institución.",
  },
];

export default async function AdminPage() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: membership } = await supabase
    .from("institution_memberships")
    .select("institution_id, role, membership_status")
    .eq("user_id", user.id)
    .eq("role", "admin")
    .eq("membership_status", "active")
    .maybeSingle();

  if (!membership) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Card className="max-w-md p-8 text-center">
          <h1 className="text-2xl font-bold text-ink">Acceso no autorizado</h1>
          <p className="mt-3 text-ink-muted">
            Tu cuenta no tiene permisos de administrador para acceder a esta
            sección.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block font-semibold text-brand underline hover:text-brand-hover"
          >
            Volver al inicio
          </Link>
        </Card>
      </div>
    );
  }

  const { data: institution } = await supabase
    .from("institutions")
    .select("name, slug")
    .eq("id", membership.institution_id)
    .maybeSingle();

  return (
    <>
      <header id="resumen" className="mb-8">
        <p className="text-sm font-semibold text-brand">
          Panel de administración
        </p>
        <h1 className="mt-2 text-3xl font-bold text-ink">
          Bienvenido a CBC Activa
        </h1>
        <p className="mt-2 text-ink-muted">
          {institution?.name ?? "Centro de Bienestar Cerebral"}
        </p>
      </header>

      <Alert
        variant="info"
        title="Tu espacio de gestión institucional"
        className="mb-8 p-5"
      >
        Desde aquí podrás organizar el trabajo del equipo y acompañar los
        procesos de bienestar, autonomía y participación de las personas
        mayores.
      </Alert>

      <h2 className="mb-4 text-lg font-bold text-ink">Resumen institucional</h2>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          "Personas mayores",
          "Profesionales",
          "Familias vinculadas",
          "Objetivos activos",
        ].map((item) => (
          <Card key={item} className="rounded-xl p-5">
            <p className="text-sm text-ink-muted">{item}</p>
            <p className="mt-3 text-2xl font-bold text-ink">—</p>
            <p className="mt-1 text-xs text-ink-muted">Pendiente de conectar</p>
          </Card>
        ))}
      </div>

      <h2 className="mb-4 text-lg font-bold text-ink">
        Gestión de la institución
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map((section) => (
          <article
            key={section.id}
            id={section.id}
            className="scroll-mt-6 rounded-xl border border-border bg-surface-card p-5 shadow-sm"
          >
            <span className="text-3xl" aria-hidden="true">
              {section.symbol}
            </span>
            <h3 className="mt-4 font-bold text-ink">{section.title}</h3>
            <p className="mt-2 text-sm text-ink-muted">{section.description}</p>
            <div className="mt-4">
              {section.href ? (
                <Link
                  href={section.href}
                  className="inline-block text-sm font-semibold text-brand underline hover:text-brand-hover"
                >
                  Abrir módulo <span aria-hidden="true">→</span>
                </Link>
              ) : (
                <Badge variant="neutral">Módulo en preparación</Badge>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
