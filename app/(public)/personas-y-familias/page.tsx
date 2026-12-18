import type { Metadata } from "next";
import Link from "next/link";
import { ActivityCatalog } from "@/components/public/ActivityCatalog";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { formatClp, getPublishedPlans } from "@/lib/plans";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Personas y familias — Mi Plan de Bienestar Cerebral",
  description:
    "Conoce Mi Plan de Bienestar Cerebral, planes disponibles y el catálogo navegable de 24 actividades del CBC.",
};

export default function PersonasYFamiliasPage() {
  const plans = getPublishedPlans();

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:py-18">
      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-personas-soft px-3 py-1 text-xs font-semibold text-personas-ink">
          Personas y familias
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Mi Plan de Bienestar Cerebral
        </h1>
        <p className="mt-2 font-heading text-xl font-semibold text-personas-ink">
          Una nueva etapa, nuevas oportunidades.
        </p>
        <p className="mt-5 text-lg leading-8 text-ink-muted">
          Un programa de acompañamiento personalizado que te invita a fortalecer
          tu bienestar cerebral, mantener tu autonomía, descubrir nuevos
          intereses y continuar construyendo tu proyecto de vida.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-muted">
          Comenzamos con una entrevista para conocerte, identificar tus
          fortalezas y comprender qué es importante para ti. Juntos construimos
          tu <strong>Plan Individual de Envejecimiento Activo</strong>,
          seleccionando actividades, metas y experiencias que respondan a tus
          intereses. Tu plan, a tu ritmo y con el acompañamiento del{" "}
          {siteConfig.brandName}.
        </p>
      </header>

      <section id="planes" className="mt-14 scroll-mt-6">
        <h2 className="text-2xl font-bold text-ink">Planes disponibles</h2>
        <p className="mt-2 text-base text-ink-muted">
          Inicia con el plan disponible hoy. La oferta está sujeta al cierre
          operativo y comercial.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className="flex flex-col justify-between border-t-4 border-t-personas p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-ink">{plan.name}</h3>
                  <Badge variant="brand">Disponible</Badge>
                </div>

                <p className="mt-4 font-heading text-3xl font-bold text-personas-ink">
                  {formatClp(plan.priceClp)}{" "}
                  <span className="text-base font-normal text-ink-muted">
                    CLP / mes
                  </span>
                </p>

                <p className="mt-3 text-sm leading-6 text-ink-muted">
                  {plan.summary}
                </p>

                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-ink">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <Link
                  href={plan.ctaHref}
                  className={buttonStyles({
                    variant: "primary",
                    size: "lg",
                    fullWidth: true,
                  })}
                >
                  {plan.ctaLabel}
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <ActivityCatalog />

      <Alert variant="info" className="mt-12 p-5">
        {siteConfig.medicalDisclaimer}
      </Alert>
    </div>
  );
}
