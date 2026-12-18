"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
      className="flex min-h-screen items-center justify-center bg-gray-50 p-6"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <p className="text-3xl font-bold text-gray-900">CBC Activa</p>
          <p className="mt-2 text-gray-600">
            Bienestar · Autonomía · Participación
          </p>
        </div>

        <h1 className="mb-2 text-xl font-semibold text-gray-900">
          Iniciar sesión
        </h1>

        <p className="mb-6 text-sm text-gray-600">
          Ingresa con tu cuenta para acceder a la plataforma.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              htmlFor="login-email"
              className="mb-2 block text-sm font-medium text-gray-800"
            >
              Correo electrónico <span aria-hidden="true">*</span>
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="next"
              className="min-h-12 w-full rounded-lg border border-gray-500 p-3 text-base text-gray-900"
              placeholder="nombre@correo.cl"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-2 block text-sm font-medium text-gray-800"
            >
              Contraseña <span aria-hidden="true">*</span>
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              autoComplete="current-password"
              enterKeyHint="done"
              className="min-h-12 w-full rounded-lg border border-gray-500 p-3 text-base text-gray-900"
              placeholder="Tu contraseña"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="min-h-12 w-full rounded-lg bg-blue-700 p-3 text-base font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
      </div>
    </main>
  );
}
