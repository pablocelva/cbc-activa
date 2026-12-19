import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { MOCK_PARTICIPANT } from "@/features/portal/mock-data";

export const metadata: Metadata = { title: "Mi perfil" };

export default function MiPerfilPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">
          Mi perfil y punto de partida
        </h1>
        <p className="mt-2 text-base leading-7 text-ink-muted">
          Información personal de ejemplo y gestión de tu consentimiento y
          autorizaciones familiares.
        </p>
      </header>

      <Card className="border-l-4 border-l-brand p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <h2 className="text-xl font-bold text-ink">
            {MOCK_PARTICIPANT.fullName}
          </h2>
          <Badge variant="success">{MOCK_PARTICIPANT.consentStatus}</Badge>
        </div>

        <dl className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-ink-muted">Nombre preferido</dt>
            <dd className="mt-1 text-base font-medium text-ink">
              {MOCK_PARTICIPANT.preferredName}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-ink-muted">Comuna</dt>
            <dd className="mt-1 text-base font-medium text-ink">
              {MOCK_PARTICIPANT.commune}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-ink-muted">Plan</dt>
            <dd className="mt-1 text-base font-medium text-ink">
              {MOCK_PARTICIPANT.planName}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-ink-muted">Fecha de consentimiento</dt>
            <dd className="mt-1 text-base font-medium text-ink">
              {MOCK_PARTICIPANT.consentDate}
            </dd>
          </div>
        </dl>
      </Card>

      <section className="border-y border-border bg-surface-card px-6 py-6">
        <h2 className="text-xl font-bold text-ink">Autorizaciones familiares</h2>
        <p className="mt-2 text-base leading-7 text-ink-muted">
          Ningún familiar puede ver tu información sin tu autorización expresa.
          Puedes otorgarla o revocarla cuando quieras.
        </p>
        <p className="mt-4 border-l-2 border-border-strong pl-4 text-sm font-medium text-ink">
          Sin familiares autorizados en este ejemplo.
        </p>
      </section>

      <Alert variant="info">
        En la Etapa 1B aquí se habilitará el formulario completo{" "}
        <strong>Mi punto de partida</strong> (con guardado de borradores) y la
        eliminación directa de cuenta. Mientras tanto puedes revisar{" "}
        <Link
          href="/eliminar-cuenta"
          className="font-semibold underline underline-offset-4"
        >
          cómo solicitar la eliminación de cuenta y datos
        </Link>
        .
      </Alert>
    </div>
  );
}
