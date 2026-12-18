import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: `Respuestas claras sobre el ${siteConfig.fullName}, planes, catálogo de actividades, privacidad e instalación en celular.`,
};

const FAQS = [
  {
    q: "¿El CBC reemplaza a un médico o neurólogo?",
    a: siteConfig.medicalDisclaimer,
  },
  {
    q: "¿Cómo me inscribo en un plan?",
    a: "Primero envías tu solicitud desde el formulario de Contacto. Nuestro equipo coordina una entrevista inicial para conocer tus intereses y fortalezas, y luego revisan juntos las condiciones e inscripción.",
  },
  {
    q: "¿El catálogo de 24 actividades equivale a 24 sesiones mensuales?",
    a: "No. El catálogo de 24 actividades es una referencia de las experiencias disponibles en las distintas áreas. En tu plan individual se eligen aquellas que mejor se ajustan a tu ritmo y metas.",
  },
  {
    q: "¿Los encuentros comunitarios Encuentro Entre Aguas tienen costo?",
    a: "No. Encuentro Entre Aguas es un programa abierto a la comunidad y al territorio, sin obligación de contratar un plan.",
  },
  {
    q: "¿Puede acceder un familiar a mi información personal?",
    a: "Únicamente si tú lo autorizas de forma expresa. El consentimiento puede otorgarse o revocarse en cualquier momento, y tu cuaderno personal Mi Proyecto de Vida es privado por defecto.",
  },
  {
    q: "¿Los juegos de la ludoteca miden deterioro cognitivo?",
    a: "No. Los resultados y puntos de los juegos son solo un apoyo de participación y bienestar; no constituyen un diagnóstico ni se comparan con otras personas.",
  },
  {
    q: "¿Cómo puedo instalar la plataforma en mi celular?",
    a: "Puedes instalarla directamente desde el navegador como aplicación web (PWA) sin pasar por tiendas. Revisa la guía paso a paso para Android y iPhone en la página de Soporte.",
  },
  {
    q: "¿Cómo puedo pedir la eliminación de mi cuenta y datos?",
    a: "Puedes solicitar la eliminación en cualquier momento desde la página Eliminar cuenta y datos, siguiendo las indicaciones de la normativa vigente (Ley 21.719).",
  },
] as const;

export default function PreguntasFrecuentesPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-14 md:py-18">
      <header className="mb-10 max-w-2xl">
        <Badge variant="brand">Ayuda</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Preguntas frecuentes
        </h1>
        <p className="mt-4 text-lg leading-8 text-ink-muted">
          Respuestas simples sobre nuestro acompañamiento, privacidad y
          funcionamiento.
        </p>
      </header>

      <div className="space-y-3">
        {FAQS.map((item) => (
          <details
            key={item.q}
            className="group rounded-2xl border border-border bg-surface-card p-5 shadow-sm"
          >
            <summary className="cursor-pointer list-none font-heading text-base font-semibold text-ink marker:hidden">
              <span className="flex items-center justify-between gap-4">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xl font-bold text-brand transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 border-t border-border pt-3 text-base leading-7 text-ink-muted">
              {item.a}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/contacto"
          className={buttonStyles({ variant: "primary", size: "lg" })}
        >
          Tengo otra consulta
        </Link>
        <Link
          href="/soporte"
          className={buttonStyles({ variant: "secondary", size: "lg" })}
        >
          Ver guía de soporte e instalación
        </Link>
      </div>
    </div>
  );
}
