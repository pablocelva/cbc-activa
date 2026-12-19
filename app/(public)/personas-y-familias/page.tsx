import type { Metadata } from "next";
import Link from "next/link";
import { ActivityCatalog } from "@/components/public/ActivityCatalog";
import { Accordion } from "@/components/ui/Accordion";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconCheck } from "@/components/ui/Icons";
import { formatClp, getPublishedPlans } from "@/lib/plans";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Personas y familias — Mi Plan de Bienestar Cerebral",
  description:
    "Conoce Mi Plan de Bienestar Cerebral, planes disponibles y el catálogo navegable de 24 actividades del CBC.",
};

const HOW_IT_WORKS_ITEMS = [
  {
    id: "entrevista-piea",
    title: "Cómo construimos tu Plan Individual (PIEA)",
    defaultOpen: true,
    content: (
      <p>
        Comenzamos con una entrevista para conocerte, identificar tus fortalezas
        y comprender qué es importante para ti. Juntos construimos tu{" "}
        <strong>Plan Individual de Envejecimiento Activo</strong>, seleccionando
        actividades, metas y experiencias que respondan a tus intereses. Tu
        plan, a tu ritmo y con el acompañamiento del {siteConfig.brandName}.
      </p>
    ),
  },
  {
    id: "familias",
    title: "Participación de familias y personas de apoyo",
    content: (
      <p>
        Si tú lo decides, familiares o personas de confianza pueden acompañarte
        en la orientación inicial y en el seguimiento, respetando siempre tu
        autonomía y tus decisiones.
      </p>
    ),
  },
] as const;

export default function PersonasYFamiliasPage() {
  const plans = getPublishedPlans();

  return (
    <div>
      {/* Apertura editorial limpia y dosificada */}
      <section className="mx-auto max-w-5xl px-6 py-14 md:py-20">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Mi Plan de Bienestar Cerebral
          </h1>
          <p className="mt-2 font-heading text-xl font-semibold text-personas-ink">
            Una nueva etapa, nuevas oportunidades.
          </p>
          <p className="mt-5 text-lg leading-8 text-ink-muted">
            Un programa de acompañamiento personalizado que te invita a
            fortalecer tu bienestar cerebral, mantener tu autonomía, descubrir
            nuevos intereses y continuar construyendo tu proyecto de vida.
          </p>
        </div>

        <div className="mt-10 max-w-3xl">
          <Accordion items={HOW_IT_WORKS_ITEMS} groupName="personas-piea" />
        </div>
      </section>

      {/* Banda de planes sobre papel claro */}
      <section
        id="planes"
        className="scroll-mt-6 border-y border-border bg-surface-card"
      >
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">
                Planes disponibles
              </h2>
              <p className="mt-3 text-base leading-7 text-ink-muted">
                Inicia con el plan disponible hoy. La oferta está sujeta al
                cierre operativo y comercial.
              </p>
            </div>

            <div className="grid gap-6 lg:col-span-7">
              {plans.map((plan) => (
                <Card
                  key={plan.id}
                  className="flex flex-col justify-between border-l-4 border-l-personas p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-ink">
                        {plan.name}
                      </h3>
                      <Badge variant="brand">Disponible</Badge>
                    </div>

                    <p className="mt-4 font-heading text-3xl font-bold text-personas-ink">
                      {formatClp(plan.priceClp)}{" "}
                      <span className="text-base font-normal text-ink-muted">
                        CLP / mes
                      </span>
                    </p>

                    <p className="mt-3 text-base leading-7 text-ink-muted">
                      {plan.summary}
                    </p>

                    <ul className="mt-5 list-none space-y-2.5 text-sm text-ink">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <IconCheck className="mt-0.5 h-4 w-4 text-personas-ink" />
                          <span>{feature}</span>
                        </li>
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
          </div>
        </div>
      </section>

      {/* Catálogo de 24 actividades y aviso legal */}
      <div className="mx-auto max-w-5xl px-6 pb-16 pt-4 md:pb-20">
        <ActivityCatalog />

        <Alert variant="info" className="mt-12 p-5">
          {siteConfig.medicalDisclaimer}
        </Alert>
      </div>
    </div>
  );
}
