"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getActiveMemberships } from "./queries";
import { getHomeRouteForRole, resolvePrimaryMembership } from "./roles";
import { loginSchema } from "./schemas";
import type { LoginActionState } from "./types";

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

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
