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
    <div className="mx-auto flex min-h-[75dvh] max-w-5xl items-center px-6 py-12 md:py-16">
      <div className="grid w-full items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 lg:pt-6">
          <p className="font-heading text-2xl font-bold text-brand">
            {siteConfig.portalName}
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-ink">
            Crear cuenta
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-muted">
            Inicia tu recorrido en {siteConfig.portalName} con calma, respeto a
            tu privacidad y consentimiento informado.
          </p>
          <p className="mt-6 border-l-2 border-brand pl-4 text-sm text-ink-muted">
            {siteConfig.purpose}
          </p>
        </div>

        <Card className="w-full p-7 sm:p-8 lg:col-span-7">
          <RegisterForm />
        </Card>
      </div>
    </div>
  );
}
