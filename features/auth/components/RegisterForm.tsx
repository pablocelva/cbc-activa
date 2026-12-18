"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { siteConfig } from "@/lib/site-config";
import { signUpDemo } from "../actions";
import type { RegisterActionState } from "../types";

const INITIAL_STATE: RegisterActionState = {
  status: "idle",
  error: null,
  fieldErrors: {},
};

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(
    signUpDemo,
    INITIAL_STATE
  );
  const [showPassword, setShowPassword] = useState(false);

  if (state.status === "success") {
    return (
      <div className="space-y-5">
        <Alert variant="success" title="Registro validado (modo prototipo)">
          <p>
            Tu formulario pasó todas las validaciones. Como esta es la etapa de
            prototipo, <strong>no se guardaron datos reales</strong>.
          </p>
        </Alert>
        <Link
          href="/mi-cbc"
          className={buttonStyles({
            variant: "primary",
            size: "lg",
            fullWidth: true,
          })}
        >
          Entrar al prototipo de {siteConfig.portalName}
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <Alert variant="info">
        Modo prototipo: usa datos de prueba. El registro real se activará junto
        con el consentimiento versionado en la siguiente etapa.
      </Alert>

      <Input
        id="register-name"
        name="fullName"
        label="Nombre completo"
        required
        autoComplete="name"
        placeholder="Ej.: Elena Morales"
        error={state.fieldErrors.fullName}
      />

      <Input
        id="register-email"
        name="email"
        type="email"
        label="Correo electrónico"
        required
        autoComplete="email"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        placeholder="nombre@correo.cl"
        error={state.fieldErrors.email}
      />

      <div>
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Input
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              label="Contraseña"
              hint="Mínimo 8 caracteres."
              required
              minLength={8}
              autoComplete="new-password"
              error={state.fieldErrors.password}
            />
          </div>
          <button
            type="button"
            aria-pressed={showPassword}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            onClick={() => setShowPassword((prev) => !prev)}
            className="mb-7 min-h-12 shrink-0 rounded-lg border border-border-strong bg-surface-card px-3 text-xs font-semibold text-ink hover:bg-surface-muted"
          >
            {showPassword ? "Ocultar" : "Mostrar"}
          </button>
        </div>
      </div>

      <Input
        id="register-confirm-password"
        name="confirmPassword"
        type={showPassword ? "text" : "password"}
        label="Confirmar contraseña"
        required
        minLength={8}
        autoComplete="new-password"
        error={state.fieldErrors.confirmPassword}
      />

      <div>
        <div className="flex items-start gap-3">
          <input
            id="register-consent"
            name="acceptedConsent"
            type="checkbox"
            required
            aria-invalid={state.fieldErrors.acceptedConsent ? true : undefined}
            aria-describedby={
              state.fieldErrors.acceptedConsent
                ? "register-consent-error"
                : undefined
            }
            className="mt-1 h-5 w-5 shrink-0 rounded border-border-strong accent-brand"
          />
          <label
            htmlFor="register-consent"
            className="text-sm leading-6 text-ink"
          >
            Otorgo mi consentimiento informado inicial y acepto la{" "}
            <Link
              href="/privacidad"
              className="font-semibold text-brand underline"
            >
              política de privacidad
            </Link>{" "}
            y los{" "}
            <Link
              href="/terminos"
              className="font-semibold text-brand underline"
            >
              términos y condiciones
            </Link>
            . <span aria-hidden="true" className="text-danger-ink">*</span>
          </label>
        </div>
        {state.fieldErrors.acceptedConsent && (
          <p
            id="register-consent-error"
            role="alert"
            className="mt-1.5 text-sm font-medium text-danger-ink"
          >
            {state.fieldErrors.acceptedConsent}
          </p>
        )}
      </div>

      {state.error && <Alert variant="danger">{state.error}</Alert>}

      <Button type="submit" disabled={isPending} fullWidth>
        {isPending ? "Validando..." : "Crear cuenta (prototipo)"}
      </Button>

      <p className="text-center text-sm text-ink-muted">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-semibold text-brand underline">
          Iniciar sesión
        </Link>
      </p>
    </form>
  );
}
