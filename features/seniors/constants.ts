import type { BadgeVariant } from "@/components/ui/Badge";

export const SENIORS_PAGE_SIZE = 10;

export const PROFILE_STATUS_MAP: Record<
  string,
  { label: string; variant: BadgeVariant }
> = {
  preliminary: { label: "Preliminar", variant: "neutral" },
  pending_activation: { label: "Pendiente de activación", variant: "warning" },
  active: { label: "Activo", variant: "success" },
  inactive: { label: "Inactivo", variant: "neutral" },
};

export const CONSENT_STATUS_MAP: Record<
  string,
  { label: string; variant: BadgeVariant }
> = {
  pending: { label: "Pendiente", variant: "warning" },
  granted: { label: "Otorgado", variant: "success" },
  revoked: { label: "Revocado", variant: "danger" },
};

export const CONTACT_CHANNEL_LABELS: Record<string, string> = {
  phone: "Teléfono",
  email: "Correo electrónico",
  family: "A través de un familiar autorizado",
  in_person: "Presencial",
};

export const PARTICIPATION_MODALITY_LABELS: Record<string, string> = {
  individual: "Individual",
  group: "Grupal",
  both: "Ambas",
};

export function getProfileStatusMeta(status: string) {
  return PROFILE_STATUS_MAP[status] ?? { label: "Inactivo", variant: "neutral" as const };
}

export function getConsentStatusMeta(status: string) {
  return CONSENT_STATUS_MAP[status] ?? { label: "Revocado", variant: "danger" as const };
}
