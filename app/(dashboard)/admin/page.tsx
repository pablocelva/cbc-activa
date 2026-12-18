export const instant = false;

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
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
    status: "DISPONIBLE",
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
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">
            Acceso no autorizado
          </h1>
          <p className="mt-3 text-gray-600">
            Tu cuenta no tiene permisos de administrador para acceder a esta
            sección.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block font-semibold text-blue-700 hover:underline"
          >
            Volver al inicio
          </Link>
        </div>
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
        <p className="text-sm font-medium text-emerald-800">
          Panel de administración
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Bienvenido a CBC Activa
        </h1>
        <p className="mt-2 text-slate-700">
          {institution?.name ?? "Centro de Bienestar Cerebral"}
        </p>
      </header>

      <div className="mb-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
        <p className="font-semibold text-emerald-900">
          Tu espacio de gestión institucional
        </p>
        <p className="mt-1 text-sm text-emerald-900">
          Desde aquí podrás organizar el trabajo del equipo y acompañar los
          procesos de bienestar, autonomía y participación de las personas
          mayores.
        </p>
      </div>

      <h2 className="mb-4 text-lg font-bold text-slate-900">
        Resumen institucional
      </h2>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          "Personas mayores",
          "Profesionales",
          "Familias vinculadas",
          "Objetivos activos",
        ].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-slate-600">{item}</p>
            <p className="mt-3 text-2xl font-bold text-slate-700">—</p>
            <p className="mt-1 text-xs text-slate-600">Pendiente de conectar</p>
          </div>
        ))}
      </div>

      <h2 className="mb-4 text-lg font-bold text-slate-900">
        Gestión de la institución
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map((section) => (
          <article
            key={section.id}
            id={section.id}
            className="scroll-mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <span className="text-3xl" aria-hidden="true">
              {section.symbol}
            </span>
            <h3 className="mt-4 font-bold text-slate-900">{section.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{section.description}</p>
            {section.href ? (
              <Link
                href={section.href}
                className="mt-4 inline-block text-xs font-semibold text-emerald-800 underline hover:text-emerald-950"
              >
                Abrir módulo →
              </Link>
            ) : (
              <p className="mt-4 text-xs font-semibold text-slate-600">
                MÓDULO EN PREPARACIÓN
              </p>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
