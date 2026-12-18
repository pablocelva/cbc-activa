import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Política de privacidad y tratamiento de datos personales del ${siteConfig.fullName} (Ley 21.719).`,
};

export default function PrivacidadPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-14 md:py-18">
      <header className="mb-8">
        <Badge variant="warning">Borrador en validación legal</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Política de privacidad
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          {siteConfig.fullName} ({siteConfig.brandName}) · {siteConfig.location}
        </p>
      </header>

      <Alert variant="warning" className="mb-8 p-5">
        Este documento es una base informativa del prototipo. Su versión
        definitiva —incluyendo razón social y revisión legal— se publicará antes
        de recibir datos personales reales o activar pagos.
      </Alert>

      <Card className="space-y-6 p-6 md:p-8">
        <section>
          <h2 className="text-xl font-semibold text-ink">
            1. Marco normativo y principio de respeto
          </h2>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            El tratamiento de datos personales se rige por la normativa chilena
            vigente, incluyendo la <strong>Ley 21.719</strong> de protección de
            datos personales y, cuando corresponda por la naturaleza de las
            prestaciones, la <strong>Ley 20.584</strong>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">
            2. Qué datos solicitamos
          </h2>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            En formularios públicos solo solicitamos datos mínimos de contacto
            (nombre, teléfono o correo, comuna u organización) para responder tu
            solicitud. <strong>No solicitamos diagnósticos ni antecedentes clínicos</strong>{" "}
            en formularios públicos.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">
            3. Consentimiento y acceso familiar
          </h2>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            El registro de un perfil preliminar no implica aceptación automática
            ni autoriza el acceso de terceros. Cualquier acceso de familiares o
            cuidadores requiere autorización expresa y revocable de la persona
            mayor.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">
            4. Tus derechos (ARCOP)
          </h2>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            Puedes ejercer en cualquier momento tus derechos de{" "}
            <strong>acceso, rectificación, cancelación/supresión, oposición y portabilidad</strong>{" "}
            de tus datos personales. Para solicitar la eliminación de tu cuenta,
            revisa{" "}
            <Link
              href="/eliminar-cuenta"
              className="font-semibold text-brand underline"
            >
              Eliminar cuenta y datos
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">
            5. Seguridad y comunicaciones
          </h2>
          <p className="mt-2 text-base leading-7 text-ink-muted">
            Aplicamos cifrado en tránsito (HTTPS), control de acceso por rol y
            aislamiento por institución. No enviamos datos sensibles ni
            información personal innecesaria en el cuerpo de correos
            electrónicos.
          </p>
        </section>
      </Card>
    </div>
  );
}
