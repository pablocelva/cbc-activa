"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getActiveMemberships } from "./queries";
import { getHomeRouteForRole, resolvePrimaryMembership } from "./roles";
import type { LoginActionState } from "./types";

const INVALID_CREDENTIALS_MESSAGE =
  "No fue posible iniciar sesión. Revisa tus credenciales.";

export async function signIn(
  _previousState: LoginActionState,
  formData: FormData
): Promise<LoginActionState> {
  const rawEmail = formData.get("email");
  const rawPassword = formData.get("password");

  const email = typeof rawEmail === "string" ? rawEmail.trim() : "";
  const password = typeof rawPassword === "string" ? rawPassword : "";

  if (!email || !password || !email.includes("@")) {
    return { error: "Ingresa un correo electrónico y contraseña válidos." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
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
