import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <header className="flex items-center justify-between border-b border-border bg-surface-card px-6 py-5 md:px-8">
        <div>
          <p className="text-2xl font-bold tracking-tight text-brand">
            CBC Activa
          </p>
          <p className="text-sm text-ink-muted">Centro de Bienestar Cerebral</p>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden rounded-full bg-brand-soft px-4 py-2 text-sm font-medium text-brand-strong md:inline-block">
            Bienestar · Autonomía · Participación
          </span>

          <Link
            href="/login"
            className={buttonStyles({ variant: "primary", size: "md" })}
          >
            Iniciar sesión
          </Link>
        </div>
      </header>

      <main id="contenido-principal" tabIndex={-1} className="flex-1">
        <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-20 text-center">
          <div className="mb-6 rounded-full bg-brand-soft px-5 py-2 text-sm font-medium text-brand-strong">
            Una nueva forma de acompañar el envejecimiento activo
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
            Cada etapa de la vida merece nuevas oportunidades para crecer.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted">
            CBC Activa conecta a personas mayores, familias y profesionales para
            construir objetivos, organizar actividades y acompañar un
            envejecimiento activo, significativo y participativo.
          </p>

          <ul className="mt-12 grid w-full max-w-4xl list-none gap-5 text-left md:grid-cols-3">
            <li className="rounded-2xl border border-border bg-surface-card p-7 shadow-sm">
              <div className="mb-4 text-3xl" aria-hidden="true">
                🌱
              </div>
              <h2 className="text-xl font-semibold text-ink">
                Personas mayores
              </h2>
              <p className="mt-3 leading-7 text-ink-muted">
                Un espacio para definir tus objetivos, descubrir actividades y
                participar activamente en tus decisiones.
              </p>
            </li>

            <li className="rounded-2xl border border-border bg-surface-card p-7 shadow-sm">
              <div className="mb-4 text-3xl" aria-hidden="true">
                🤝
              </div>
              <h2 className="text-xl font-semibold text-ink">Profesionales</h2>
              <p className="mt-3 leading-7 text-ink-muted">
                Herramientas para acompañar procesos, planificar actividades y
                registrar avances.
              </p>
            </li>

            <li className="rounded-2xl border border-border bg-surface-card p-7 shadow-sm">
              <div className="mb-4 text-3xl" aria-hidden="true">
                💚
              </div>
              <h2 className="text-xl font-semibold text-ink">
                Familias y cuidadores
              </h2>
              <p className="mt-3 leading-7 text-ink-muted">
                Una forma de acompañar y colaborar respetando las decisiones y
                autorizaciones de cada persona mayor.
              </p>
            </li>
          </ul>

          <p className="mt-12 text-sm text-ink-muted">
            Un proyecto del Centro de Bienestar Cerebral
          </p>
        </section>
      </main>

      <footer className="border-t border-border bg-surface-card px-6 py-6 text-center text-sm text-ink-muted">
        CBC Activa · Bienestar cerebral y envejecimiento activo
      </footer>
    </div>
  );
}
