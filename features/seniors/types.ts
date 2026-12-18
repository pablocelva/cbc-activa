export type ProfileStatus =
  | "preliminary"
  | "pending_activation"
  | "active"
  | "inactive";

export type ConsentStatus = "pending" | "granted" | "revoked";

export type ContactChannel = "phone" | "email" | "family" | "in_person";

export type ParticipationModality = "individual" | "group" | "both";

export type SeniorListItem = {
  id: string;
  first_name: string;
  last_name: string;
  preferred_name: string | null;
  profile_status: string;
  consent_status: string;
};

export type SeniorDetail = SeniorListItem & {
  birth_date: string;
  phone: string | null;
  email: string | null;
  commune: string | null;
  region: string | null;
  interests: string[];
  preferred_contact_channel: string | null;
  participation_modality: string | null;
  created_at: string;
};

export type SeniorCounts = {
  total: number;
  pending: number;
  active: number;
};

export type CreateSeniorActionState = {
  error: string | null;
  fieldErrors: Partial<Record<string, string>>;
};
