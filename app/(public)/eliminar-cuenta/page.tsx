import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Eliminar cuenta y datos",
  description: `Instrucciones para solicitar la eliminación de tu cuenta y datos personales en ${siteConfig.fullName} (Ley 21.719).`,
};

export default function EliminarCuentaPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-14 md:py-18">
      <header className="mb-8 max-w-2xl">
        <Badge variant="brand">Privacidad y derechos ARCOP</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Eliminar cuenta y datos
        </h1>
        <p className="mt-4 text-lg leading-8 text-ink-muted">
          Tienes derecho a solicitar la eliminación o anonimización de tu cuenta
          y datos personales en el {siteConfig.fullName} en cualquier momento.
        </p>
      </header>

      <Card className="space-y-6 p-6 md:p-8">
        <section>
          <h2 className="text-xl font-semibold text-ink">
            ¿Qué datos se eliminan?
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-ink-muted">
            <li>Credenciales de acceso y datos de identificación de tu cuenta.</li>
            <li>Preferencias, intereses y cuaderno personal Mi Proyecto de Vida.</li>
            <li>Autorizaciones de acceso otorgadas a familiares o cuidadores.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">
            ¿Qué puede conservarse temporalmente?
          </h2>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            Solo registros estrictamente exigidos por obligación legal o
            tributaria (por ejemplo, comprobantes de pago) y evidencia mínima de
            revocación/auditoría, de forma anonimizada cuando corresponda.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">
            Cómo realizar la solicitud
          </h2>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            Mientras se habilita el botón directo de eliminación dentro de{" "}
            {siteConfig.portalName} (y en la futura app móvil), puedes
            solicitarlo enviando un mensaje desde{" "}
            <Link
              href="/contacto?tipo=personas"
              className="font-semibold text-brand underline"
            >
              Contacto
            </Link>{" "}
            indicando tu nombre y correo registrado (sin incluir antecedentes
            clínicos).
          </p>
        </section>
      </Card>

      <Alert variant="info" className="mt-8 p-5">
        Verificaremos tu identidad antes de ejecutar la eliminación para
        proteger tu cuenta contra solicitudes no autorizadas.
      </Alert>

      <div className="mt-10">
        <Link
          href="/contacto?tipo=personas"
          className={buttonStyles({ variant: "primary", size: "lg" })}
        >
          Solicitar eliminación de cuenta
        </Link>
      </div>
    </div>
  );
}
