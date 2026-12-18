
export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF8F3] text-[#34443C]">
      <header className="flex items-center justify-between border-b border-[#E8E3D8] bg-white px-8 py-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#426653]">
            CBC Activa
          </h1>
          <p className="text-sm text-[#718078]">
            Centro de Bienestar Cerebral
          </p>
        </div>

        <span className="hidden rounded-full bg-[#EDF3EC] px-4 py-2 text-sm text-[#426653] sm:inline-block">
          Bienestar · Autonomía · Participación
        </span>
      </header>

      <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-20 text-center">
        <div className="mb-6 rounded-full bg-[#E8F0E8] px-5 py-2 text-sm font-medium text-[#426653]">
          Una nueva forma de acompañar el envejecimiento activo
        </div>

        <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Cada etapa de la vida merece nuevas oportunidades para crecer.
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#68766E]">
          CBC Activa conecta a personas mayores, familias y profesionales
          para construir objetivos, organizar actividades y acompañar
          un envejecimiento activo, significativo y participativo.
        </p>

        <div className="mt-12 grid w-full max-w-4xl gap-5 text-left md:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E2D8] bg-white p-7 shadow-sm">
            <div className="mb-4 text-3xl">🌱</div>
            <h3 className="text-xl font-semibold">Personas mayores</h3>
            <p className="mt-3 leading-7 text-[#68766E]">
              Un espacio para definir tus objetivos, descubrir actividades
              y participar activamente en tus decisiones.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E2D8] bg-white p-7 shadow-sm">
            <div className="mb-4 text-3xl">🤝</div>
            <h3 className="text-xl font-semibold">Profesionales</h3>
            <p className="mt-3 leading-7 text-[#68766E]">
              Herramientas para acompañar procesos, planificar actividades
              y registrar avances.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E2D8] bg-white p-7 shadow-sm">
            <div className="mb-4 text-3xl">💚</div>
            <h3 className="text-xl font-semibold">Familias y cuidadores</h3>
            <p className="mt-3 leading-7 text-[#68766E]">
              Una forma de acompañar y colaborar respetando las decisiones
              y autorizaciones de cada persona mayor.
            </p>
          </div>
        </div>

        <p className="mt-12 text-sm text-[#718078]">
          Un proyecto del Centro de Bienestar Cerebral
        </p>
      </section>

      <footer className="border-t border-[#E8E3D8] bg-white px-6 py-6 text-center text-sm text-[#718078]">
        CBC Activa · Bienestar cerebral y envejecimiento activo
      </footer>
    </main>
  );
}
