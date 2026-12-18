export type InstitutionRole = "admin" | "professional" | "senior" | "family";

export type InstitutionSummary = {
  name: string;
  slug: string;
  status: string | null;
};

export type ActiveMembership = {
  institutionId: string;
  role: InstitutionRole;
  institution: InstitutionSummary | null;
};

export type LoginActionState = {
  error: string | null;
};

export type RegisterActionState = {
  status: "idle" | "success" | "error";
  error: string | null;
  fieldErrors: Partial<Record<string, string>>;
};
