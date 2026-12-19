import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { buttonStyles } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: `Respuestas claras sobre el ${siteConfig.fullName}, planes, catálogo de actividades, privacidad e instalación en celular.`,
};

const FAQS = [
  {
    id: "reemplazo-medico",
    title: "¿El CBC reemplaza a un médico o neurólogo?",
    defaultOpen: true,
    content: <p>{siteConfig.medicalDisclaimer}</p>,
  },
  {
    id: "inscripcion",
    title: "¿Cómo me inscribo en un plan?",
    content: (
      <p>
        Primero envías tu solicitud desde el formulario de Contacto. Nuestro
        equipo coordina una entrevista inicial para conocer tus intereses y
        fortalezas, y luego revisan juntos las condiciones e inscripción.
      </p>
    ),
  },
  {
    id: "catalogo-24",
    title: "¿El catálogo de 24 actividades equivale a 24 sesiones mensuales?",
    content: (
      <p>
        No. El catálogo de 24 actividades es una referencia de las experiencias
        disponibles en las distintas áreas. En tu plan individual se eligen
        aquellas que mejor se ajustan a tu ritmo y metas.
      </p>
    ),
  },
  {
    id: "encuentro-costo",
    title: "¿Los encuentros comunitarios Encuentro Entre Aguas tienen costo?",
    content: (
      <p>
        No. Encuentro Entre Aguas es un programa abierto a la comunidad y al
        territorio, sin obligación de contratar un plan.
      </p>
    ),
  },
  {
    id: "acceso-familiar",
    title: "¿Puede acceder un familiar a mi información personal?",
    content: (
      <p>
        Únicamente si tú lo autorizas de forma expresa. El consentimiento puede
        otorgarse o revocarse en cualquier momento, y tu cuaderno personal Mi
        Proyecto de Vida es privado por defecto.
      </p>
    ),
  },
  {
    id: "ludoteca-diagnostico",
    title: "¿Los juegos de la ludoteca miden deterioro cognitivo?",
    content: (
      <p>
        No. Los resultados y puntos de los juegos son solo un apoyo de
        participación y bienestar; no constituyen un diagnóstico ni se comparan
        con otras personas.
      </p>
    ),
  },
  {
    id: "instalar-pwa",
    title: "¿Cómo puedo instalar la plataforma en mi celular?",
    content: (
      <p>
        Puedes instalarla directamente desde el navegador como aplicación web
        (PWA) sin pasar por tiendas. Revisa la guía paso a paso para Android y
        iPhone en la página de Soporte.
      </p>
    ),
  },
  {
    id: "eliminar-datos",
    title: "¿Cómo puedo pedir la eliminación de mi cuenta y datos?",
    content: (
      <p>
        Puedes solicitar la eliminación en cualquier momento desde la página
        Eliminar cuenta y datos, siguiendo las indicaciones de la normativa
        vigente (Ley 21.719).
      </p>
    ),
  },
] as const;

export default function PreguntasFrecuentesPage() {
  return (
    <div>
      <section className="mx-auto max-w-4xl px-6 py-14 md:py-20">
        <header className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Preguntas frecuentes
          </h1>
          <p className="mt-4 text-lg leading-8 text-ink-muted">
            Respuestas simples sobre nuestro acompañamiento, privacidad y
            funcionamiento.
          </p>
        </header>
      </section>

      <section className="border-y border-border bg-surface-card">
        <div className="mx-auto max-w-4xl px-6 py-14 md:py-18">
          <Accordion items={FAQS} groupName="cbc-faq" />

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
      </section>
    </div>
  );
}
