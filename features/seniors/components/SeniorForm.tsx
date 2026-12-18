"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import type { CreateSeniorActionState } from "../types";

const INITIAL_STATE: CreateSeniorActionState = {
  error: null,
  fieldErrors: {},
};

type CreateSeniorAction = (
  previousState: CreateSeniorActionState,
  formData: FormData
) => Promise<CreateSeniorActionState>;

export function SeniorForm({ action }: { action: CreateSeniorAction }) {
  const [state, formAction, isPending] = useActionState(action, INITIAL_STATE);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    preferred_name: "",
    birth_date: "",
    phone: "",
    email: "",
    commune: "",
    region: "",
    interests: "",
    preferred_contact_channel: "",
    participation_modality: "",
  });

  function updateField(field: keyof typeof form, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  return (
    <form action={formAction} className="space-y-6">
      <fieldset className="rounded-2xl border border-border bg-surface-card p-6 shadow-sm">
        <legend className="mb-5 text-xl font-semibold text-ink">
          1. Datos personales
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            id="senior-first-name"
            name="first_name"
            label="Nombres"
            value={form.first_name}
            onChange={(e) => updateField("first_name", e.target.value)}
            error={state.fieldErrors.first_name}
            required
            autoComplete="given-name"
          />

          <Input
            id="senior-last-name"
            name="last_name"
            label="Apellidos"
            value={form.last_name}
            onChange={(e) => updateField("last_name", e.target.value)}
            error={state.fieldErrors.last_name}
            required
            autoComplete="family-name"
          />

          <Input
            id="senior-preferred-name"
            name="preferred_name"
            label="Nombre preferido"
            value={form.preferred_name}
            onChange={(e) => updateField("preferred_name", e.target.value)}
            error={state.fieldErrors.preferred_name}
            placeholder="¿Cómo prefiere que le llamen?"
          />

          <Input
            id="senior-birth-date"
            name="birth_date"
            type="date"
            label="Fecha de nacimiento"
            value={form.birth_date}
            onChange={(e) => updateField("birth_date", e.target.value)}
            error={state.fieldErrors.birth_date}
            max="9999-12-31"
            required
          />
        </div>
      </fieldset>

      <fieldset className="rounded-2xl border border-border bg-surface-card p-6 shadow-sm">
        <legend className="mb-5 text-xl font-semibold text-ink">
          2. Contacto y ubicación
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            id="senior-phone"
            name="phone"
            type="tel"
            label="Teléfono"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            error={state.fieldErrors.phone}
            autoComplete="tel"
          />

          <Input
            id="senior-email"
            name="email"
            type="email"
            label="Correo electrónico"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            error={state.fieldErrors.email}
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />

          <Input
            id="senior-commune"
            name="commune"
            label="Comuna"
            value={form.commune}
            onChange={(e) => updateField("commune", e.target.value)}
            error={state.fieldErrors.commune}
          />

          <Input
            id="senior-region"
            name="region"
            label="Región"
            value={form.region}
            onChange={(e) => updateField("region", e.target.value)}
            error={state.fieldErrors.region}
          />

          <Select
            id="senior-contact-channel"
            name="preferred_contact_channel"
            label="Canal de contacto preferido"
            value={form.preferred_contact_channel}
            onChange={(e) =>
              updateField("preferred_contact_channel", e.target.value)
            }
            error={state.fieldErrors.preferred_contact_channel}
          >
            <option value="">Seleccionar</option>
            <option value="phone">Teléfono</option>
            <option value="email">Correo electrónico</option>
            <option value="family">A través de un familiar autorizado</option>
            <option value="in_person">Presencial</option>
          </Select>

          <Select
            id="senior-modality"
            name="participation_modality"
            label="Modalidad de participación"
            value={form.participation_modality}
            onChange={(e) =>
              updateField("participation_modality", e.target.value)
            }
            error={state.fieldErrors.participation_modality}
          >
            <option value="">Seleccionar</option>
            <option value="individual">Individual</option>
            <option value="group">Grupal</option>
            <option value="both">Ambas</option>
          </Select>
        </div>
      </fieldset>

      <fieldset className="rounded-2xl border border-border bg-surface-card p-6 shadow-sm">
        <legend className="mb-4 text-xl font-semibold text-ink">
          3. Intereses personales
        </legend>

        <Textarea
          id="senior-interests"
          name="interests"
          label="Intereses"
          hint="Registra intereses o actividades que le gustaría realizar. Sepáralos mediante comas."
          rows={3}
          value={form.interests}
          onChange={(e) => updateField("interests", e.target.value)}
          error={state.fieldErrors.interests}
          placeholder="Ej.: música, lectura, jardinería, caminatas"
        />
      </fieldset>

      <Alert
        variant="warning"
        title="Consentimiento y participación"
        className="p-6"
      >
        <p>
          Este registro crea un perfil preliminar. No representa por sí mismo la
          aceptación de la persona mayor ni autoriza el acceso de familiares a
          su información. El consentimiento deberá obtenerse y registrarse
          mediante un procedimiento específico.
        </p>
        <p className="mt-3 font-medium">
          El perfil se guardará con consentimiento pendiente.
        </p>
      </Alert>

      {state.error && <Alert variant="danger">{state.error}</Alert>}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/personas-mayores"
          className={buttonStyles({ variant: "secondary", size: "lg" })}
        >
          Cancelar
        </Link>

        <Button type="submit" disabled={isPending}>
          {isPending ? "Guardando..." : "Guardar perfil preliminar"}
        </Button>
      </div>
    </form>
  );
}
