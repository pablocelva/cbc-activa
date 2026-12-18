import type { Metadata } from "next";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: `Condiciones generales de uso de la plataforma del ${siteConfig.fullName}.`,
};

export default function TerminosPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-14 md:py-18">
      <header className="mb-8">
        <Badge variant="warning">Borrador en validación legal</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Términos y condiciones
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          {siteConfig.fullName} ({siteConfig.brandName}) · {siteConfig.location}
        </p>
      </header>

      <Alert variant="warning" className="mb-8 p-5">
        Versión preliminar para el prototipo. Las condiciones comerciales,
        renovación y cancelación definitivas serán validadas antes de activar
        cobros reales.
      </Alert>

      <Card className="space-y-6 p-6 md:p-8">
        <section>
          <h2 className="text-xl font-semibold text-ink">
            1. Naturaleza del servicio (aviso no médico)
          </h2>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            {siteConfig.medicalDisclaimer} La plataforma no es un servicio de
            urgencias ni ofrece monitoreo médico permanente.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">
            2. Uso de la plataforma
          </h2>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            El acceso al área privada ({siteConfig.portalName}) es personal e
            intransferible. Cada persona es responsable de mantener la
            confidencialidad de sus credenciales.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">
            3. Planes y actividades
          </h2>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            La oferta, precios y prestaciones de cada plan están sujetos al
            cierre operativo y comercial informado antes de la inscripción. El
            catálogo de 24 actividades es de referencia y no equivale a 24
            sesiones profesionales mensuales.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">
            4. Contenidos y propiedad intelectual
          </h2>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            Los textos, metodología, actividades y diseños pertenecen al{" "}
            {siteConfig.fullName} y no pueden reproducirse con fines comerciales
            sin autorización previa.
          </p>
        </section>
      </Card>
    </div>
  );
}
