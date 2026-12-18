"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { siteConfig } from "@/lib/site-config";
import { signIn } from "../actions";
import type { LoginActionState } from "../types";

const INITIAL_STATE: LoginActionState = { error: null };

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [state, formAction, isPending] = useActionState(signIn, INITIAL_STATE);

  return (
    <form action={formAction} className="space-y-5">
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
        required
        autoComplete="current-password"
        enterKeyHint="done"
        placeholder="Tu contraseña"
      />

      {state.error && <Alert variant="danger">{state.error}</Alert>}

      <Button type="submit" disabled={isPending} fullWidth>
        {isPending ? "Ingresando..." : "Ingresar"}
      </Button>

      <p className="text-center text-sm text-ink-muted">
        ¿Aún no tienes cuenta?{" "}
        <Link href="/registro" className="font-semibold text-brand underline">
          Crear cuenta
        </Link>
      </p>

      <div className="border-t border-border pt-4">
        <Link
          href="/mi-cbc"
          className={buttonStyles({
            variant: "secondary",
            size: "md",
            fullWidth: true,
          })}
        >
          Explorar prototipo de {siteConfig.portalName} (datos ficticios)
        </Link>
      </div>
    </form>
  );
}
