"use server";

import {
  communityContactSchema,
  institutionContactSchema,
  mapContactFieldErrors,
  personContactSchema,
  resolveContactType,
  type ContactActionState,
} from "./schemas";

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function readChecked(formData: FormData, key: string): boolean {
  return formData.get(key) === "on";
}

export async function submitContactAction(
  _previousState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const type = resolveContactType(readString(formData, "type"));
  const acceptedPrivacy = readChecked(formData, "acceptedPrivacy");

  let result;
  if (type === "comunidad") {
    result = communityContactSchema.safeParse({
      name: readString(formData, "name"),
      organization: readString(formData, "organization"),
      contact: readString(formData, "contact"),
      interestType: readString(formData, "interestType"),
      message: readString(formData, "message"),
      acceptedPrivacy,
    });
  } else if (type === "instituciones") {
    result = institutionContactSchema.safeParse({
      institutionName: readString(formData, "institutionName"),
      contactName: readString(formData, "contactName"),
      role: readString(formData, "role"),
      email: readString(formData, "email"),
      programInterest: readString(formData, "programInterest"),
      coverage: readString(formData, "coverage"),
      requirements: readString(formData, "requirements"),
      acceptedPrivacy,
    });
  } else {
    result = personContactSchema.safeParse({
      name: readString(formData, "name"),
      contact: readString(formData, "contact"),
      commune: readString(formData, "commune"),
      inquiryFor: readString(formData, "inquiryFor"),
      message: readString(formData, "message"),
      acceptedPrivacy,
    });
  }

  if (!result.success) {
    return {
      status: "error",
      message: "Revisa los campos marcados antes de enviar tu solicitud.",
      fieldErrors: mapContactFieldErrors(result.error.issues),
    };
  }

  // Etapa 1A (modo prototipo): no se almacena ni registra PII en logs.
  // En Etapa 1B (bloque 1.6) aquí se conectará el envío real vía Resend + rate limiting.
  return {
    status: "success",
    message:
      "¡Gracias por escribirnos! Tu solicitud fue validada correctamente (modo prototipo: el envío real por correo se activará al conectar Resend en la siguiente etapa).",
    fieldErrors: {},
  };
}
