import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-16 text-center md:py-20">
      <div className="mb-6 rounded-full bg-brand-soft px-5 py-2 text-sm font-medium text-brand-strong">
        {siteConfig.tagline}
      </div>

      <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
        Tu historia continúa. Tu bienestar cerebral también.
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted">
        Acompañamos a las personas a construir una vida activa, autónoma y con
        sentido, integrando ciencia, tecnología y comunidad en{" "}
        {siteConfig.location}.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/personas-y-familias"
          className={buttonStyles({ variant: "primary", size: "lg" })}
        >
          Conoce nuestros programas
        </Link>
        {siteConfig.features.showCompaniesProgram && (
          <Link
            href="/empresas-y-convenios"
            className={buttonStyles({ variant: "secondary", size: "lg" })}
          >
            Solicitar una propuesta institucional
          </Link>
        )}
      </div>

      <ul className="mt-14 grid w-full max-w-4xl list-none gap-5 text-left md:grid-cols-3">
        <li className="flex flex-col justify-between rounded-2xl border border-border border-t-4 border-t-personas bg-surface-card p-6 shadow-sm">
          <div>
            <div className="mb-3 text-3xl" aria-hidden="true">
              🌱
            </div>
            <h2 className="text-lg font-semibold text-ink">
              Mi Plan de Bienestar Cerebral
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              Acompañamiento personalizado para envejecer activamente, a tu
              ritmo y respetando tus decisiones.
            </p>
          </div>
          <Link
            href="/personas-y-familias"
            className="mt-4 inline-block text-sm font-semibold text-personas-ink underline"
          >
            Ver programa <span aria-hidden="true">→</span>
          </Link>
        </li>

        <li className="flex flex-col justify-between rounded-2xl border border-border border-t-4 border-t-comunidad bg-surface-card p-6 shadow-sm">
          <div>
            <div className="mb-3 text-3xl" aria-hidden="true">
              🤝
            </div>
            <h2 className="text-lg font-semibold text-ink">
              Encuentro Entre Aguas
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              Espacios abiertos de aprendizaje, bienestar y participación
              comunitaria entre generaciones.
            </p>
          </div>
          <Link
            href="/encuentro-entre-aguas"
            className="mt-4 inline-block text-sm font-semibold text-comunidad-ink underline"
          >
            Ver encuentros <span aria-hidden="true">→</span>
          </Link>
        </li>

        <li className="flex flex-col justify-between rounded-2xl border border-border border-t-4 border-t-empresas bg-surface-card p-6 shadow-sm">
          <div>
            <div className="mb-3 text-3xl" aria-hidden="true">
              🧭
            </div>
            <h2 className="text-lg font-semibold text-ink">Legado Activo</h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              Preparación para la jubilación y transferencia intergeneracional
              de saberes para empresas e instituciones.
            </p>
          </div>
          <Link
            href="/empresas-y-convenios"
            className="mt-4 inline-block text-sm font-semibold text-empresas-ink underline"
          >
            Ver convenios <span aria-hidden="true">→</span>
          </Link>
        </li>
      </ul>

      <p className="mt-12 text-sm font-medium text-ink-muted">
        {siteConfig.purpose}
      </p>
    </section>
  );
}
