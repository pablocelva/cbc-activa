import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Soporte y ayuda",
  description: `Canales de ayuda y guía para instalar ${siteConfig.brandName} en tu celular Android o iPhone.`,
};

export default function SoportePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-14 md:py-18">
      <header className="mb-10 max-w-2xl">
        <Badge variant="brand">Soporte</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Soporte y ayuda
        </h1>
        <p className="mt-4 text-lg leading-8 text-ink-muted">
          Si necesitas apoyo para ingresar, usar la plataforma o ajustar el
          tamaño de letra, aquí tienes nuestras guías y canales de contacto.
        </p>
      </header>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-ink">
          Cómo instalar {siteConfig.brandName} en tu celular
        </h2>
        <p className="mt-2 text-base text-ink-muted">
          Puedes agregar un acceso directo en tu pantalla de inicio (como una
          app normal) sin pasar por tiendas.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Card>
            <h3 className="text-lg font-semibold text-brand">
              En Android (Chrome)
            </h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-ink-muted">
              <li>Abre este sitio en el navegador Google Chrome.</li>
              <li>
                Toca el menú de los tres puntos (arriba a la derecha) o el aviso{" "}
                <strong>“Instalar aplicación”</strong>.
              </li>
              <li>Confirma tocando <strong>Instalar</strong>.</li>
              <li>El ícono aparecerá en tu pantalla de inicio.</li>
            </ol>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-brand">
              En iPhone (Safari)
            </h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-ink-muted">
              <li>Abre este sitio en el navegador Safari.</li>
              <li>
                Toca el botón <strong>Compartir</strong> (el cuadrado con una
                flecha hacia arriba).
              </li>
              <li>
                Desliza hacia abajo y elige{" "}
                <strong>“Agregar a pantalla de inicio”</strong>.
              </li>
              <li>Toca <strong>Agregar</strong> (arriba a la derecha).</li>
            </ol>
          </Card>
        </div>
      </section>

      <Card className="p-6 md:p-8">
        <h2 className="text-xl font-semibold text-ink">
          ¿Necesitas hablar con una persona?
        </h2>
        <p className="mt-2 text-base text-ink-muted">
          Escríbenos mediante el formulario de contacto o al correo de
          referencia{" "}
          <span className="font-semibold text-ink">
            {siteConfig.contactEmail}
          </span>{" "}
          *(pendiente de confirmación de dominio definitivo)*.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
      </Card>
    </div>
  );
}
