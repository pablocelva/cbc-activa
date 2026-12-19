import { Suspense, ViewTransition } from "react";
import { connection } from "next/server";
import { DashboardFooter } from "@/components/layout/DashboardFooter";
import { Sidebar } from "@/components/layout/Sidebar";
import { SignOutButton } from "@/features/auth/components/SignOutButton";
import { getCurrentUser } from "@/features/auth/queries";

async function SidebarSessionFooter() {
  await connection();

  const user = await getCurrentUser();
  if (!user) {
    return null;
  }

  return (
    <>
      <p className="text-xs text-brand-soft">Sesión iniciada como</p>
      <p className="mt-1 break-all text-sm text-white">{user.email}</p>
      <SignOutButton />
    </>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-surface md:flex">
      <Suspense
        fallback={
          <div className="h-16 w-full bg-sidebar md:h-auto md:w-64 md:shrink-0" />
        }
      >
        <Sidebar
          footer={
            <Suspense
              fallback={
                <p className="text-xs text-brand-soft">Cargando sesión...</p>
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
          <ViewTransition
            enter="cbc-page-enter"
            exit="cbc-page-exit"
            default="none"
          >
            {children}
          </ViewTransition>
        </main>
        <DashboardFooter />
      </div>
    </div>
  );
}
