import { Card } from "@/components/ui/Card";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { siteConfig } from "@/lib/site-config";

export default function LoginPage() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center px-6 py-12">
      <Card className="w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <p className="font-heading text-3xl font-bold text-brand">
            {siteConfig.portalName}
          </p>
          <p className="mt-2 text-sm text-ink-muted">{siteConfig.fullName}</p>
        </div>

        <h1 className="mb-2 text-xl font-semibold text-ink">Iniciar sesión</h1>

        <p className="mb-6 text-sm text-ink-muted">
          Ingresa con tu cuenta para acceder a la plataforma.
        </p>

        <LoginForm />
      </Card>
    </div>
  );
}
