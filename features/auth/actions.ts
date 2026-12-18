"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getActiveMemberships } from "./queries";
import { getHomeRouteForRole, resolvePrimaryMembership } from "./roles";
import { loginSchema, registerSchema } from "./schemas";
import type { LoginActionState, RegisterActionState } from "./types";

const INVALID_CREDENTIALS_MESSAGE =
  "No fue posible iniciar sesión. Revisa tus credenciales.";

export async function signIn(
  _previousState: LoginActionState,
  formData: FormData
): Promise<LoginActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      error:
        parsed.error.issues[0]?.message ??
        "Ingresa un correo electrónico y contraseña válidos.",
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return { error: INVALID_CREDENTIALS_MESSAGE };
  }

  const { memberships } = await getActiveMemberships(data.user.id);
  const primary = resolvePrimaryMembership(memberships);
  const destination = primary ? getHomeRouteForRole(primary.role) : "/admin";

  redirect(destination);
}

export async function signUpDemo(
  _previousState: RegisterActionState,
  formData: FormData
): Promise<RegisterActionState> {
  const read = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };

  const parsed = registerSchema.safeParse({
    fullName: read("fullName"),
    email: read("email"),
    password: read("password"),
    confirmPassword: read("confirmPassword"),
    acceptedConsent: formData.get("acceptedConsent") === "on",
  });

  if (!parsed.success) {
    const fieldErrors: Partial<Record<string, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      status: "error",
      error: "Revisa los campos marcados antes de continuar.",
      fieldErrors,
    };
  }

  // Etapa 1A (modo prototipo): no se crean cuentas reales ni se registra PII.
  // En Etapa 1B se conectará a supabase.auth.signUp + registro de consentimiento versionado.
  return {
    status: "success",
    error: null,
    fieldErrors: {},
  };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
