import { Suspense } from "react";
import { connection } from "next/server";
import { signOut } from "@/app/actions/auth";
import { DashboardFooter } from "@/components/layout/DashboardFooter";
import { Sidebar } from "@/components/layout/Sidebar";
import { createClient } from "@/lib/supabase/server";

async function SidebarSessionFooter() {
  await connection();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  return (
    <>
      <p className="text-xs text-slate-300">Sesión iniciada como</p>
      <p className="mt-1 break-all text-sm">{user.email}</p>
      <form action={signOut} className="mt-4">
        <button
          type="submit"
          className="min-h-10 text-sm text-slate-200 underline hover:text-white"
        >
          Cerrar sesión
        </button>
      </form>
    </>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Suspense fallback={<div className="w-full bg-slate-900 md:w-64 md:shrink-0" />}>
        <Sidebar
          footer={
            <Suspense
              fallback={
                <p className="text-xs text-slate-300">Cargando sesión...</p>
              }
            >
              <SidebarSessionFooter />
            </Suspense>
          }
        />
      </Suspense>

      <div className="flex min-w-0 flex-1 flex-col">
        <main
          id="contenido-principal"
          tabIndex={-1}
          className="flex-1 p-6 md:p-10"
        >
          {children}
        </main>
        <DashboardFooter />
      </div>
    </div>
  );
}
