import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardFooter } from "@/components/layout/DashboardFooter";
import { PortalBottomNav } from "@/components/layout/PortalBottomNav";
import { PortalSidebar } from "@/components/layout/PortalSidebar";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.portalName} (Prototipo)`,
    template: `%s | ${siteConfig.portalName}`,
  },
  robots: { index: false, follow: false },
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-surface md:flex">
      <Suspense
        fallback={<div className="h-16 w-full bg-sidebar md:h-auto md:w-72 md:shrink-0" />}
      >
        <PortalSidebar />
      </Suspense>

      <div className="flex min-w-0 flex-1 flex-col pb-20 md:pb-0">
        <div
          role="note"
          className="border-b border-warning-border bg-warning-bg px-6 py-2.5 text-xs font-medium text-warning-ink md:px-10"
        >
          Modo prototipo (Etapa 1A): estás navegando con{" "}
          <strong>datos ficticios de ejemplo</strong>. No ingreses información
          personal o médica real.
        </div>

        <main
          id="contenido-principal"
          tabIndex={-1}
          className="@container flex-1 p-6 md:p-10"
        >
          {children}
        </main>

        <div className="cbc-hide-in-standalone">
          <DashboardFooter />
        </div>
      </div>

      <Suspense fallback={null}>
        <PortalBottomNav />
      </Suspense>
    </div>
  );
}
