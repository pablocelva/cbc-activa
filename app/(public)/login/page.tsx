import { Card } from "@/components/ui/Card";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { siteConfig } from "@/lib/site-config";

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[75dvh] max-w-5xl items-center px-6 py-12 md:py-16">
      <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="font-heading text-2xl font-bold text-brand">
            {siteConfig.portalName}
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-ink">
            Iniciar sesión
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-muted">
            Ingresa a tu espacio personal del {siteConfig.fullName} para revisar
            tu plan, escribir en tu cuaderno privado o disfrutar de la ludoteca.
          </p>
          <p className="mt-6 border-l-2 border-brand pl-4 text-sm text-ink-muted">
            “{siteConfig.seal}”
          </p>
        </div>

        <Card className="w-full p-7 sm:p-8 lg:col-span-7">
          <LoginForm />
        </Card>
      </div>
    </div>
  );
}
