import type { Metadata } from "next";
import { Suspense } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ContactTabs } from "@/features/contact/components/ContactTabs";
import { resolveContactType } from "@/features/contact/schemas";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Escríbenos al ${siteConfig.fullName} en ${siteConfig.location}: consultas de personas y familias, comunidad o propuestas institucionales.`,
};

async function ContactoContent({
  searchParams,
}: {
  searchParams: Promise<{ tipo?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialType = resolveContactType(params.tipo);
  return <ContactTabs initialType={initialType} />;
}

export default function ContactoPage({
  searchParams,
}: {
  searchParams: Promise<{ tipo?: string | string[] }>;
}) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-14 md:py-18">
      <header className="mb-10 max-w-2xl">
        <Badge variant="brand">{siteConfig.location}</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Contacto
        </h1>
        <p className="mt-4 text-lg leading-8 text-ink-muted">
          Elige el formulario según tu consulta. Nuestro equipo responderá para
          coordinar una orientación, entrevista o reunión institucional.
        </p>
      </header>

      <Suspense
        fallback={
          <Card>
            <p className="py-6 text-center text-ink-muted">
              Cargando formulario...
            </p>
          </Card>
        }
      >
        <ContactoContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
