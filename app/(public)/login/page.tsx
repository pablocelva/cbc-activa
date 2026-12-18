import { Card } from "@/components/ui/Card";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default function LoginPage() {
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

        <LoginForm />
      </Card>
    </main>
  );
}
