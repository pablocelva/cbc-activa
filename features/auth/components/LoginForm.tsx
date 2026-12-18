"use client";

import { useActionState, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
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
    </form>
  );
}
