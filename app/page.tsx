import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F3] text-[#26332C]">
      <header className="flex items-center justify-between border-b border-[#E8E3D8] bg-white px-8 py-5">
        <div>
          <p className="text-2xl font-bold tracking-tight text-[#335242]">
            CBC Activa
          </p>
          <p className="text-sm text-[#4D5D55]">
            Centro de Bienestar Cerebral
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden rounded-full bg-[#EDF3EC] px-4 py-2 text-sm font-medium text-[#2F4C3D] md:inline-block">
            Bienestar · Autonomía · Participación
          </span>

          <Link
            href="/login"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#335242] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#274033]"
          >
            Iniciar sesión
          </Link>
        </div>
      </header>

      <main id="contenido-principal" tabIndex={-1} className="flex-1">
        <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-20 text-center">
          <div className="mb-6 rounded-full bg-[#E8F0E8] px-5 py-2 text-sm font-medium text-[#2F4C3D]">
            Una nueva forma de acompañar el envejecimiento activo
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Cada etapa de la vida merece nuevas oportunidades para crecer.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4A5951]">
            CBC Activa conecta a personas mayores, familias y profesionales
            para construir objetivos, organizar actividades y acompañar
            un envejecimiento activo, significativo y participativo.
          </p>

          <ul className="mt-12 grid w-full max-w-4xl list-none gap-5 text-left md:grid-cols-3">
            <li className="rounded-2xl border border-[#E5E2D8] bg-white p-7 shadow-sm">
              <div className="mb-4 text-3xl" aria-hidden="true">
                🌱
              </div>
              <h2 className="text-xl font-semibold">Personas mayores</h2>
              <p className="mt-3 leading-7 text-[#4A5951]">
                Un espacio para definir tus objetivos, descubrir actividades
                y participar activamente en tus decisiones.
              </p>
            </li>

            <li className="rounded-2xl border border-[#E5E2D8] bg-white p-7 shadow-sm">
              <div className="mb-4 text-3xl" aria-hidden="true">
                🤝
              </div>
              <h2 className="text-xl font-semibold">Profesionales</h2>
              <p className="mt-3 leading-7 text-[#4A5951]">
                Herramientas para acompañar procesos, planificar actividades
                y registrar avances.
              </p>
            </li>

            <li className="rounded-2xl border border-[#E5E2D8] bg-white p-7 shadow-sm">
              <div className="mb-4 text-3xl" aria-hidden="true">
                💚
              </div>
              <h2 className="text-xl font-semibold">Familias y cuidadores</h2>
              <p className="mt-3 leading-7 text-[#4A5951]">
                Una forma de acompañar y colaborar respetando las decisiones
                y autorizaciones de cada persona mayor.
              </p>
            </li>
          </ul>

          <p className="mt-12 text-sm text-[#4D5D55]">
            Un proyecto del Centro de Bienestar Cerebral
          </p>
        </section>
      </main>

      <footer className="border-t border-[#E8E3D8] bg-white px-6 py-6 text-center text-sm text-[#4D5D55]">
        CBC Activa · Bienestar cerebral y envejecimiento activo
      </footer>
    </div>
  );
}
