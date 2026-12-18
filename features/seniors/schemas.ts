import { z } from "zod";

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidPastOrTodayDate(value: string): boolean {
  if (!DATE_REGEX.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed <= new Date();
}

const optionalTrimmed = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} no puede superar los ${max} caracteres.`)
    .transform((value) => value || null);

export const createSeniorSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(1, "Completa los nombres.")
    .max(100, "Los nombres no pueden superar los 100 caracteres."),
  last_name: z
    .string()
    .trim()
    .min(1, "Completa los apellidos.")
    .max(100, "Los apellidos no pueden superar los 100 caracteres."),
  preferred_name: optionalTrimmed(100, "El nombre preferido"),
  birth_date: z
    .string()
    .trim()
    .min(1, "Completa la fecha de nacimiento.")
    .refine(
      (value) => DATE_REGEX.test(value),
      "Ingresa una fecha de nacimiento válida."
    )
    .refine(
      isValidPastOrTodayDate,
      "La fecha de nacimiento no puede ser futura."
    ),
  phone: optionalTrimmed(30, "El teléfono"),
  email: z
    .string()
    .trim()
    .max(160, "El correo no puede superar los 160 caracteres.")
    .refine(
      (value) => value === "" || z.email().safeParse(value).success,
      "Ingresa un correo electrónico válido."
    )
    .transform((value) => value || null),
  commune: optionalTrimmed(100, "La comuna"),
  region: optionalTrimmed(100, "La región"),
  interests: z
    .string()
    .max(500, "Los intereses no pueden superar los 500 caracteres.")
    .transform((value) =>
      value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
        .slice(0, 20)
    ),
  preferred_contact_channel: z
    .enum(["", "phone", "email", "family", "in_person"])
    .transform((value) => value || null),
  participation_modality: z
    .enum(["", "individual", "group", "both"])
    .transform((value) => value || null),
});

export type CreateSeniorInput = z.output<typeof createSeniorSchema>;

function readField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export function extractSeniorFormValues(formData: FormData) {
  return {
    first_name: readField(formData, "first_name"),
    last_name: readField(formData, "last_name"),
    preferred_name: readField(formData, "preferred_name"),
    birth_date: readField(formData, "birth_date"),
    phone: readField(formData, "phone"),
    email: readField(formData, "email"),
    commune: readField(formData, "commune"),
    region: readField(formData, "region"),
    interests: readField(formData, "interests"),
    preferred_contact_channel: readField(formData, "preferred_contact_channel"),
    participation_modality: readField(formData, "participation_modality"),
  };
}

export function mapZodFieldErrors(
  issues: readonly { path: readonly PropertyKey[]; message: string }[]
): Partial<Record<string, string>> {
  const fieldErrors: Partial<Record<string, string>> = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
