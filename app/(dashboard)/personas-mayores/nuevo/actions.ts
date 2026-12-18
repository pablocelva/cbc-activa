"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireRole } from "@/features/auth/queries";
import { insertSeniorProfile } from "@/features/seniors/queries";
import {
  createSeniorSchema,
  extractSeniorFormValues,
  mapZodFieldErrors,
} from "@/features/seniors/schemas";
import type { CreateSeniorActionState } from "@/features/seniors/types";

export async function createSeniorAction(
  _previousState: CreateSeniorActionState,
  formData: FormData
): Promise<CreateSeniorActionState> {
  const { user, membership } = await requireRole(["admin"]);

  if (!membership) {
    return {
      error: "No tienes permisos de administrador para registrar perfiles.",
      fieldErrors: {},
    };
  }

  const raw = extractSeniorFormValues(formData);
  const parsed = createSeniorSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      error: "Revisa los campos marcados antes de continuar.",
      fieldErrors: mapZodFieldErrors(parsed.error.issues),
    };
  }

  const { ok } = await insertSeniorProfile({
    institutionId: membership.institutionId,
    createdBy: user.id,
    input: parsed.data,
  });

  if (!ok) {
    return {
      error: "No fue posible guardar el perfil. Inténtalo nuevamente.",
      fieldErrors: {},
    };
  }

  revalidatePath("/personas-mayores");
  redirect("/personas-mayores");
}
