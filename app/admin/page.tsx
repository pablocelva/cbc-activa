export const instant = false;

import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/actions/auth";

const sections = [
  {
    id: "personas",
    symbol: "🌱",
    title: "Personas mayores",
    description: "Perfiles, preferencias y participación.",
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
      <main className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">
            Acceso no autorizado
          </h1>
          <p className="mt-3 text-gray-600">
            Tu cuenta no tiene permisos de administrador para acceder a esta sección.
          </p>
          <Link href="/login" className="mt-6 inline-block font-semibold text-blue-700">
            Volver al inicio de sesión
          </Link>
        </div>
      </main>
    );
  }

  const { data: institution } = await supabase
    .from("institutions")
    .select("name, slug")
    .eq("id", membership.institution_id)
    .maybeSingle();

  return (
    <main className="min-h-screen bg-slate-50 md:flex">
      <aside className="w-full bg-slate-900 p-6 text-white md:min-h-screen md:w-64 md:shrink-0">
        <div className="mb-8">
          <p className="text-2xl font-bold">CBC Activa</p>
          <p className="mt-1 text-sm text-slate-300">
            Bienestar · Autonomía · Participación
          </p>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Administración
        </p>

        <nav className="space-y-2">
          <a href="#resumen" className="block rounded-lg bg-slate-700 px-4 py-3 text-sm font-medium">
            ◫ Resumen general
          </a>
          <Link href="/personas-mayores" className="block rounded-lg px-4 py-3 text-sm text-slate-200 hover:bg-slate-800">
            🌱 Personas mayores
          </Link>
          <a href="#profesionales" className="block rounded-lg px-4 py-3 text-sm text-slate-200 hover:bg-slate-800">
            🤝 Profesionales
          </a>
          <a href="#familias" className="block rounded-lg px-4 py-3 text-sm text-slate-200 hover:bg-slate-800">
            💚 Familias y cuidadores
          </a>
          <a href="#usuarios" className="block rounded-lg px-4 py-3 text-sm text-slate-200 hover:bg-slate-800">
            🔐 Usuarios y permisos
          </a>
          <a href="#configuracion" className="block rounded-lg px-4 py-3 text-sm text-slate-200 hover:bg-slate-800">
            ⚙️ Configuración
          </a>
        </nav>

        <div className="mt-10 border-t border-slate-700 pt-5">
          <p className="text-xs text-slate-400">Sesión iniciada como</p>
          <p className="mt-1 break-all text-sm">{user.email}</p>
          <form action={signOut} className="mt-4">
            <button
              type="submit"
              className="text-sm text-slate-300 underline hover:text-white"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
      </aside>

      <section className="min-w-0 flex-1 p-6 md:p-10">
        <header id="resumen" className="mb-8">
          <p className="text-sm font-medium text-emerald-700">
            Panel de administración
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Bienvenido a CBC Activa
          </h1>
          <p className="mt-2 text-slate-600">
            {institution?.name ?? "Centro de Bienestar Cerebral"}
          </p>
        </header>

        <div className="mb-8 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
          <p className="font-semibold text-emerald-900">
            Tu espacio de gestión institucional
          </p>
          <p className="mt-1 text-sm text-emerald-800">
            Desde aquí podrás organizar el trabajo del equipo y acompañar
            los procesos de bienestar, autonomía y participación de las
            personas mayores.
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
            <div key={item} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">{item}</p>
              <p className="mt-3 text-2xl font-bold text-slate-400">—</p>
              <p className="mt-1 text-xs text-slate-400">
                Pendiente de conectar
              </p>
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
              <span className="text-3xl">{section.symbol}</span>
              <h3 className="mt-4 font-bold text-slate-900">
                {section.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {section.description}
              </p>
              <p className="mt-4 text-xs font-semibold text-emerald-700">
                MÓDULO EN PREPARACIÓN
              </p>
            </article>
          ))}
        </div>

        <footer className="mt-12 border-t border-slate-200 pt-5 text-sm text-slate-500">
          CBC Activa · Centro de Bienestar Cerebral
        </footer>
      </section>
    </main>
  );
}
