import { Suspense, ViewTransition } from "react";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { PublicHeader } from "@/components/layout/PublicHeader";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <Suspense fallback={<div className="h-18 border-b border-border bg-surface-card" />}>
        <PublicHeader />
      </Suspense>
      <main id="contenido-principal" tabIndex={-1} className="flex-1">
        <ViewTransition
          enter="cbc-page-enter"
          exit="cbc-page-exit"
          default="none"
        >
          {children}
        </ViewTransition>
      </main>
      <PublicFooter />
    </div>
  );
}
