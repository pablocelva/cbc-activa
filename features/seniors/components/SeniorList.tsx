import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { getConsentStatusMeta, getProfileStatusMeta } from "../constants";
import type { SeniorListItem } from "../types";

function buildPageHref(page: number, query: string): string {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/personas-mayores?${qs}` : "/personas-mayores";
}

export function SeniorList({
  items,
  error,
  query,
  page,
  totalPages,
}: {
  items: SeniorListItem[];
  error: boolean;
  query: string;
  page: number;
  totalPages: number;
}) {
  if (error) {
    return (
      <div className="mt-6">
        <Alert variant="danger" className="text-center">
          No se pudieron cargar los perfiles. Inténtalo nuevamente.
        </Alert>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <p className="mt-8 py-8 text-center text-ink-muted">
        {query
          ? `No se encontraron perfiles que coincidan con “${query}”.`
          : "Todavía no hay personas mayores registradas."}
      </p>
    );
  }

  return (
    <div className="mt-6">
      <ul className="list-none space-y-3">
        {items.map((persona) => {
          const profileStatus = getProfileStatusMeta(persona.profile_status);
          const consentStatus = getConsentStatusMeta(persona.consent_status);

          return (
            <li
              key={persona.id}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-base font-semibold text-ink">
                    <Link
                      href={`/personas-mayores/${persona.id}`}
                      className="text-ink underline-offset-4 hover:text-brand hover:underline"
                    >
                      {persona.first_name} {persona.last_name}
                    </Link>
                  </h3>
                  {persona.preferred_name && (
                    <p className="mt-1 text-sm text-ink-muted">
                      Nombre preferido: {persona.preferred_name}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={profileStatus.variant}>
                    Estado: {profileStatus.label}
                  </Badge>
                  <Badge variant={consentStatus.variant}>
                    Consentimiento: {consentStatus.label}
                  </Badge>
                  <Link
                    href={`/personas-mayores/${persona.id}`}
                    className="ml-1 text-sm font-semibold text-brand underline hover:text-brand-hover"
                    aria-label={`Ver ficha de ${persona.first_name} ${persona.last_name}`}
                  >
                    Ver ficha
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {totalPages > 1 && (
        <nav
          aria-label="Paginación de perfiles"
          className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-4"
        >
          <p className="text-sm text-ink-muted">
            Página {page} de {totalPages}
          </p>
          <div className="flex gap-2">
            {page > 1 && (
              <Link
                href={buildPageHref(page - 1, query)}
                className={buttonStyles({ variant: "secondary", size: "md" })}
              >
                <span aria-hidden="true">←</span> Anterior
              </Link>
            )}
            {page < totalPages && (
              <Link
                href={buildPageHref(page + 1, query)}
                className={buttonStyles({ variant: "secondary", size: "md" })}
              >
                Siguiente <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
