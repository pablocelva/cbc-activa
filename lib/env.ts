function requireEnv(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(
      `Falta la variable de entorno requerida: ${name}. Revisa .env.local usando .env.example como referencia.`
    );
  }
  return value;
}

export function getSupabaseEnv() {
  // Next.js solo inyecta NEXT_PUBLIC_* en el cliente cuando se accede de forma estática.
  const url = requireEnv(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    "NEXT_PUBLIC_SUPABASE_URL"
  );
  const publishableKey = requireEnv(
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
  );

  return { url, publishableKey };
}
