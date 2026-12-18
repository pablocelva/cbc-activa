import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  CONTACT_CHANNEL_LABELS,
  PARTICIPATION_MODALITY_LABELS,
  getConsentStatusMeta,
  getProfileStatusMeta,
} from "../constants";
import type { SeniorDetail } from "../types";

function formatDate(dateString: string): string {
  const parsed = new Date(
    dateString.includes("T") ? dateString : `${dateString}T00:00:00`
  );
  if (Number.isNaN(parsed.getTime())) return dateString;
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

function DetailRow({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <dt className="text-sm font-medium text-ink-muted">{label}</dt>
      <dd className="mt-1 text-base text-ink">{value || "No registrado"}</dd>
    </div>
  );
}

export function SeniorDetailCard({ senior }: { senior: SeniorDetail }) {
  const profileStatus = getProfileStatusMeta(senior.profile_status);
  const consentStatus = getConsentStatusMeta(senior.consent_status);
  const contactChannel = senior.preferred_contact_channel
    ? CONTACT_CHANNEL_LABELS[senior.preferred_contact_channel] ??
      senior.preferred_contact_channel
    : null;
  const modality = senior.participation_modality
    ? PARTICIPATION_MODALITY_LABELS[senior.participation_modality] ??
      senior.participation_modality
    : null;

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-start">
          <div>
            <h2 className="text-2xl font-bold text-ink">
              {senior.first_name} {senior.last_name}
            </h2>
            {senior.preferred_name && (
              <p className="mt-1 text-base text-ink-muted">
                Nombre preferido: {senior.preferred_name}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant={profileStatus.variant}>
              Estado: {profileStatus.label}
            </Badge>
            <Badge variant={consentStatus.variant}>
              Consentimiento: {consentStatus.label}
            </Badge>
          </div>
        </div>

        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          <DetailRow
            label="Fecha de nacimiento"
            value={formatDate(senior.birth_date)}
          />
          <DetailRow
            label="Fecha de registro"
            value={formatDate(senior.created_at)}
          />
          <DetailRow label="Teléfono" value={senior.phone} />
          <DetailRow label="Correo electrónico" value={senior.email} />
          <DetailRow label="Comuna" value={senior.commune} />
          <DetailRow label="Región" value={senior.region} />
          <DetailRow label="Canal de contacto preferido" value={contactChannel} />
          <DetailRow label="Modalidad de participación" value={modality} />
        </dl>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-ink">Intereses personales</h2>
        {senior.interests.length === 0 ? (
          <p className="mt-3 text-base text-ink-muted">
            Sin intereses registrados.
          </p>
        ) : (
          <ul className="mt-3 flex list-none flex-wrap gap-2">
            {senior.interests.map((interest) => (
              <li key={interest}>
                <Badge variant="brand">{interest}</Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
