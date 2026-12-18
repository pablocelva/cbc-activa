"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError("No fue posible iniciar sesión. Revisa tus credenciales.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <main
      id="contenido-principal"
      tabIndex={-1}
      className="flex min-h-screen items-center justify-center bg-surface p-6"
    >
      <Card className="w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <p className="text-3xl font-bold text-brand">CBC Activa</p>
          <p className="mt-2 text-ink-muted">
            Bienestar · Autonomía · Participación
          </p>
        </div>

        <h1 className="mb-2 text-xl font-semibold text-ink">Iniciar sesión</h1>

        <p className="mb-6 text-sm text-ink-muted">
          Ingresa con tu cuenta para acceder a la plataforma.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <Input
            id="login-email"
            name="email"
            type="email"
            label="Correo electrónico"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="next"
            placeholder="nombre@correo.cl"
          />

          <Input
            id="login-password"
            name="password"
            type="password"
            label="Contraseña"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoComplete="current-password"
            enterKeyHint="done"
            placeholder="Tu contraseña"
          />

          {error && <Alert variant="danger">{error}</Alert>}

          <Button type="submit" disabled={loading} fullWidth>
            {loading ? "Ingresando..." : "Ingresar"}
          </Button>
        </form>
      </Card>
    </main>
  );
}
