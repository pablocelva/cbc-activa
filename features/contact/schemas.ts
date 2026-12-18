import { z } from "zod";

export type ContactType = "personas" | "comunidad" | "instituciones";

export type ContactActionState = {
  status: "idle" | "success" | "error";
  message: string | null;
  fieldErrors: Partial<Record<string, string>>;
};

const privacyCheckbox = z.literal(true, {
  error: "Debes autorizar el contacto y aceptar el aviso de privacidad.",
});

const optionalText = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} no puede superar los ${max} caracteres.`)
    .transform((value) => value || null);

export const personContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ingresa tu nombre completo.")
    .max(120, "El nombre no puede superar los 120 caracteres."),
  contact: z
    .string()
    .trim()
    .min(5, "Ingresa un teléfono o correo electrónico válido.")
    .max(160, "El dato de contacto no puede superar los 160 caracteres."),
  commune: z
    .string()
    .trim()
    .min(2, "Ingresa tu comuna.")
    .max(100, "La comuna no puede superar los 100 caracteres."),
  inquiryFor: z.enum(["self", "family"]),
  message: optionalText(600, "El mensaje"),
  acceptedPrivacy: privacyCheckbox,
});

export const communityContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ingresa tu nombre.")
    .max(120, "El nombre no puede superar los 120 caracteres."),
  organization: optionalText(140, "La organización o territorio"),
  contact: z
    .string()
    .trim()
    .min(5, "Ingresa un teléfono o correo electrónico válido.")
    .max(160, "El dato de contacto no puede superar los 160 caracteres."),
  interestType: z.enum(["participate", "organize"]),
  message: optionalText(600, "El mensaje"),
  acceptedPrivacy: privacyCheckbox,
});

export const institutionContactSchema = z.object({
  institutionName: z
    .string()
    .trim()
    .min(2, "Ingresa el nombre de la institución o empresa.")
    .max(160, "El nombre no puede superar los 160 caracteres."),
  contactName: z
    .string()
    .trim()
    .min(2, "Ingresa el nombre de la persona de contacto.")
    .max(120, "El nombre no puede superar los 120 caracteres."),
  role: z
    .string()
    .trim()
    .min(2, "Ingresa tu cargo.")
    .max(120, "El cargo no puede superar los 120 caracteres."),
  email: z
    .string()
    .trim()
    .min(1, "Ingresa tu correo electrónico institucional.")
    .pipe(z.email("Ingresa un correo electrónico válido.")),
  programInterest: z.enum([
    "legado-activo",
    "convenio-membresias",
    "encuentro-entre-aguas",
    "talleres",
    "otro",
  ]),
  coverage: optionalText(120, "La cobertura aproximada"),
  requirements: z
    .string()
    .trim()
    .min(10, "Cuéntanos brevemente tus requerimientos (mínimo 10 caracteres).")
    .max(1000, "Los requerimientos no pueden superar los 1000 caracteres."),
  acceptedPrivacy: privacyCheckbox,
});

export function resolveContactType(
  raw: string | string[] | undefined
): ContactType {
  const value = typeof raw === "string" ? raw : "";
  if (value === "comunidad" || value === "instituciones") {
    return value;
  }
  return "personas";
}

export function mapContactFieldErrors(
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
