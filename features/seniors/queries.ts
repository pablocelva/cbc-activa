import "server-only";

import { createClient } from "@/lib/supabase/server";
import { SENIORS_PAGE_SIZE } from "./constants";
import type { CreateSeniorInput } from "./schemas";
import type { SeniorCounts, SeniorDetail, SeniorListItem } from "./types";

function sanitizeSearchTerm(raw: string): string {
  return raw.trim().replaceAll(/[,()]/g, " ").slice(0, 80);
}

export async function getSeniorsList({
  institutionId,
  query = "",
  page = 1,
}: {
  institutionId: string;
  query?: string;
  page?: number;
}): Promise<{
  items: SeniorListItem[];
  total: number;
  page: number;
  totalPages: number;
  error: boolean;
}> {
  const safePage = Number.isFinite(page) && page >= 1 ? Math.floor(page) : 1;
  const from = (safePage - 1) * SENIORS_PAGE_SIZE;
  const to = from + SENIORS_PAGE_SIZE - 1;

  const supabase = await createClient();

  let request = supabase
    .from("senior_profiles")
    .select(
      "id, first_name, last_name, preferred_name, profile_status, consent_status",
      { count: "exact" }
    )
    .eq("institution_id", institutionId)
    .order("created_at", { ascending: false })
    .range(from, to);

  const term = sanitizeSearchTerm(query);
  if (term) {
    const pattern = `%${term}%`;
    request = request.or(
      `first_name.ilike.${pattern},last_name.ilike.${pattern},preferred_name.ilike.${pattern}`
    );
  }

  const { data, count, error } = await request;

  if (error) {
    console.error("[seniors] Error listando perfiles:", error.code);
    return {
      items: [],
      total: 0,
      page: safePage,
      totalPages: 1,
      error: true,
    };
  }

  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / SENIORS_PAGE_SIZE));

  return {
    items: (data as SeniorListItem[] | null) ?? [],
    total,
    page: safePage,
    totalPages,
    error: false,
  };
}

export async function getSeniorsCounts(institutionId: string): Promise<{
  counts: SeniorCounts | null;
  error: boolean;
}> {
  const supabase = await createClient();

  const [totalRes, pendingRes, activeRes] = await Promise.all([
    supabase
      .from("senior_profiles")
      .select("id", { count: "exact", head: true })
      .eq("institution_id", institutionId),
    supabase
      .from("senior_profiles")
      .select("id", { count: "exact", head: true })
      .eq("institution_id", institutionId)
      .in("profile_status", ["preliminary", "pending_activation"]),
    supabase
      .from("senior_profiles")
      .select("id", { count: "exact", head: true })
      .eq("institution_id", institutionId)
      .eq("profile_status", "active"),
  ]);

  if (totalRes.error || pendingRes.error || activeRes.error) {
    console.error(
      "[seniors] Error obteniendo métricas:",
      totalRes.error?.code ?? pendingRes.error?.code ?? activeRes.error?.code
    );
    return { counts: null, error: true };
  }

  return {
    counts: {
      total: totalRes.count ?? 0,
      pending: pendingRes.count ?? 0,
      active: activeRes.count ?? 0,
    },
    error: false,
  };
}

export async function getSeniorById({
  institutionId,
  id,
}: {
  institutionId: string;
  id: string;
}): Promise<{ senior: SeniorDetail | null; error: boolean }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("senior_profiles")
    .select(
      "id, first_name, last_name, preferred_name, birth_date, phone, email, commune, region, interests, preferred_contact_channel, participation_modality, profile_status, consent_status, created_at"
    )
    .eq("id", id)
    .eq("institution_id", institutionId)
    .maybeSingle();

  if (error) {
    console.error("[seniors] Error consultando ficha:", error.code);
    return { senior: null, error: true };
  }

  if (!data) {
    return { senior: null, error: false };
  }

  const raw = data as Omit<SeniorDetail, "interests"> & {
    interests: string[] | null;
  };

  return {
    senior: {
      ...raw,
      interests: Array.isArray(raw.interests) ? raw.interests : [],
    },
    error: false,
  };
}

export async function insertSeniorProfile({
  institutionId,
  createdBy,
  input,
}: {
  institutionId: string;
  createdBy: string;
  input: CreateSeniorInput;
}): Promise<{ ok: boolean }> {
  const supabase = await createClient();

  const { error } = await supabase.from("senior_profiles").insert({
    institution_id: institutionId,
    created_by: createdBy,
    first_name: input.first_name,
    last_name: input.last_name,
    preferred_name: input.preferred_name,
    birth_date: input.birth_date,
    phone: input.phone,
    email: input.email,
    commune: input.commune,
    region: input.region,
    interests: input.interests,
    preferred_contact_channel: input.preferred_contact_channel,
    participation_modality: input.participation_modality,
  });

  if (error) {
    console.error("[seniors] Error creando perfil:", error.code);
    return { ok: false };
  }

  return { ok: true };
}
