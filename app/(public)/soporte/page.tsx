import type { Metadata } from "next";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Soporte y ayuda",
  description: `Canales de ayuda y guía para instalar ${siteConfig.brandName} en tu celular Android o iPhone.`,
};

export default function SoportePage() {
  return (
    <div>
      <section className="mx-auto max-w-4xl px-6 py-14 md:py-20">
        <header className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Soporte y ayuda
          </h1>
          <p className="mt-4 text-lg leading-8 text-ink-muted">
            Si necesitas apoyo para ingresar, usar la plataforma o ajustar el
            tamaño de letra, aquí tienes nuestras guías y canales de contacto.
          </p>
        </header>
      </section>

      <section className="border-y border-border bg-surface-card">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">
            Cómo instalar {siteConfig.brandName} en tu celular
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-7 text-ink-muted">
            Puedes agregar un acceso directo en tu pantalla de inicio (como una
            app normal) sin pasar por tiendas.
          </p>

          <div className="mt-10 grid gap-10 md:grid-cols-2 md:divide-x md:divide-border">
            <div className="md:pr-8">
              <h3 className="text-xl font-bold text-brand">
                En Android (Chrome)
              </h3>
              <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-base leading-7 text-ink-muted">
                <li>Abre este sitio en el navegador Google Chrome.</li>
                <li>
                  Toca el menú de los tres puntos (arriba a la derecha) o el
                  aviso <strong>“Instalar aplicación”</strong>.
                </li>
                <li>
                  Confirma tocando <strong>Instalar</strong>.
                </li>
                <li>El ícono aparecerá en tu pantalla de inicio.</li>
              </ol>
            </div>

            <div className="md:pl-8">
              <h3 className="text-xl font-bold text-brand">
                En iPhone (Safari)
              </h3>
              <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-base leading-7 text-ink-muted">
                <li>Abre este sitio en el navegador Safari.</li>
                <li>
                  Toca el botón <strong>Compartir</strong> (el cuadrado con una
                  flecha hacia arriba).
                </li>
                <li>
                  Desliza hacia abajo y elige{" "}
                  <strong>“Agregar a pantalla de inicio”</strong>.
                </li>
                <li>
                  Toca <strong>Agregar</strong> (arriba a la derecha).
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14 md:py-18">
        <h2 className="text-2xl font-bold text-ink">
          ¿Necesitas hablar con una persona?
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-ink-muted">
          Escríbenos mediante el formulario de contacto o al correo de
          referencia{" "}
          <span className="font-semibold text-ink">
            {siteConfig.contactEmail}
          </span>{" "}
          (pendiente de confirmación de dominio definitivo).
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contacto"
            className={buttonStyles({ variant: "primary", size: "lg" })}
          >
            Ir a Contacto
          </Link>
          <Link
            href="/preguntas-frecuentes"
            className={buttonStyles({ variant: "secondary", size: "lg" })}
          >
            Ver preguntas frecuentes
          </Link>
        </div>
      </section>
    </div>
  );
}
