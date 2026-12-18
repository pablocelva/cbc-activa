import "server-only";

import type { User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  hasRole,
  isInstitutionRole,
  resolvePrimaryMembership,
} from "./roles";
import type {
  ActiveMembership,
  InstitutionRole,
  InstitutionSummary,
} from "./types";

type RawInstitution = {
  name?: unknown;
  slug?: unknown;
  status?: unknown;
};

type RawMembershipRow = {
  institution_id: unknown;
  role: unknown;
  institutions: RawInstitution | RawInstitution[] | null;
};

function normalizeInstitution(
  raw: RawInstitution | RawInstitution[] | null
): InstitutionSummary | null {
  const item = Array.isArray(raw) ? raw[0] : raw;
  if (!item || typeof item.name !== "string" || typeof item.slug !== "string") {
    return null;
  }

  return {
    name: item.name,
    slug: item.slug,
    status: typeof item.status === "string" ? item.status : null,
  };
}

export async function getCurrentUser(): Promise<User | null> {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return user;
}

export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

export async function getActiveMemberships(userId: string): Promise<{
  memberships: ActiveMembership[];
  error: boolean;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("institution_memberships")
    .select("institution_id, role, institutions(name, slug, status)")
    .eq("user_id", userId)
    .eq("membership_status", "active");

  if (error || !data) {
    if (error) {
      console.error(
        "[auth] Error consultando membresías activas:",
        error.code
      );
    }
    return { memberships: [], error: Boolean(error) };
  }

  const memberships: ActiveMembership[] = [];
  for (const row of data as RawMembershipRow[]) {
    if (
      typeof row.institution_id === "string" &&
      isInstitutionRole(row.role)
    ) {
      memberships.push({
        institutionId: row.institution_id,
        role: row.role,
        institution: normalizeInstitution(row.institutions),
      });
    }
  }

  return { memberships, error: false };
}

export async function requireRole(
  allowedRoles: readonly InstitutionRole[]
): Promise<{
  user: User;
  membership: ActiveMembership | null;
  memberships: ActiveMembership[];
  error: boolean;
}> {
  const user = await requireUser();
  const { memberships, error } = await getActiveMemberships(user.id);
  const matching = memberships.filter((m) => hasRole(m.role, allowedRoles));

  return {
    user,
    membership: resolvePrimaryMembership(matching),
    memberships: matching,
    error,
  };
}
