import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Crear cuenta",
  robots: { index: false, follow: false },
};

export default function RegistroPage() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center px-6 py-12">
      <Card className="w-full max-w-md p-8">
        <div className="mb-6 text-center">
          <p className="font-heading text-3xl font-bold text-brand">
            {siteConfig.portalName}
          </p>
          <p className="mt-2 text-sm text-ink-muted">{siteConfig.fullName}</p>
        </div>

        <h1 className="mb-2 text-xl font-semibold text-ink">Crear cuenta</h1>
        <p className="mb-6 text-sm text-ink-muted">
          Inicia tu recorrido en {siteConfig.portalName}.
        </p>

        <RegisterForm />
      </Card>
    </div>
  );
}
