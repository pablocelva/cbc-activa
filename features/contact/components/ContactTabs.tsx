"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { submitContactAction } from "../actions";
import type { ContactActionState, ContactType } from "../schemas";

const INITIAL_STATE: ContactActionState = {
  status: "idle",
  message: null,
  fieldErrors: {},
};

const TABS: readonly { id: ContactType; label: string; description: string }[] = [
  {
    id: "personas",
    label: "Personas y familias",
    description:
      "Solicita información o una entrevista inicial para ti o para un familiar.",
  },
  {
    id: "comunidad",
    label: "Comunidad",
    description:
      "Participa en Encuentro Entre Aguas o coordina una jornada en tu territorio.",
  },
  {
    id: "instituciones",
    label: "Empresas e instituciones",
    description:
      "Solicita una propuesta para convenios, talleres o el programa Legado Activo.",
  },
];

function PrivacyConsent({
  id,
  error,
}: {
  id: string;
  error?: string;
}) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          name="acceptedPrivacy"
          type="checkbox"
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-5 w-5 shrink-0 rounded border-border-strong accent-brand"
        />
        <label htmlFor={id} className="text-sm leading-6 text-ink">
          Autorizo al CBC a contactarme para responder esta solicitud y acepto
          el{" "}
          <Link href="/privacidad" className="font-semibold text-brand underline">
            aviso de privacidad
          </Link>
          . <span aria-hidden="true" className="text-danger-ink">*</span>
        </label>
      </div>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-sm font-medium text-danger-ink"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function ContactFormBody({ type }: { type: ContactType }) {
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    INITIAL_STATE
  );

  if (state.status === "success" && state.message) {
    return (
      <Alert variant="success" title="Solicitud recibida" className="p-6">
        <p>{state.message}</p>
      </Alert>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="type" value={type} />

      <Alert variant="warning">
        Por tu privacidad y seguridad, <strong>no incluyas diagnósticos médicos
        ni antecedentes clínicos</strong> en este formulario.
      </Alert>

      {type === "personas" && (
        <>
          <Input
            id="person-name"
            name="name"
            label="Nombre completo"
            required
            autoComplete="name"
            error={state.fieldErrors.name}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              id="person-contact"
              name="contact"
              label="Teléfono o correo electrónico"
              required
              placeholder="Ej.: +56 9 1234 5678 o nombre@correo.cl"
              error={state.fieldErrors.contact}
            />
            <Input
              id="person-commune"
              name="commune"
              label="Comuna"
              required
              placeholder="Ej.: Antofagasta"
              error={state.fieldErrors.commune}
            />
          </div>
          <Select
            id="person-inquiry-for"
            name="inquiryFor"
            label="¿La consulta es para ti o para un familiar?"
            defaultValue="self"
            error={state.fieldErrors.inquiryFor}
          >
            <option value="self">Para mí</option>
            <option value="family">Para un familiar o persona mayor</option>
          </Select>
          <Textarea
            id="person-message"
            name="message"
            label="Mensaje (opcional)"
            rows={3}
            placeholder="Cuéntanos brevemente en qué podemos orientarte."
            error={state.fieldErrors.message}
          />
        </>
      )}

      {type === "comunidad" && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              id="community-name"
              name="name"
              label="Nombre"
              required
              autoComplete="name"
              error={state.fieldErrors.name}
            />
            <Input
              id="community-org"
              name="organization"
              label="Organización o territorio (opcional)"
              placeholder="Ej.: Junta de vecinos, club, sector"
              error={state.fieldErrors.organization}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              id="community-contact"
              name="contact"
              label="Teléfono o correo electrónico"
              required
              error={state.fieldErrors.contact}
            />
            <Select
              id="community-interest"
              name="interestType"
              label="¿Cómo te gustaría participar?"
              defaultValue="participate"
              error={state.fieldErrors.interestType}
            >
              <option value="participate">Participar en un encuentro</option>
              <option value="organize">Organizar un encuentro en mi comunidad</option>
            </Select>
          </div>
          <Textarea
            id="community-message"
            name="message"
            label="Mensaje (opcional)"
            rows={3}
            error={state.fieldErrors.message}
          />
        </>
      )}

      {type === "instituciones" && (
        <>
          <Input
            id="inst-name"
            name="institutionName"
            label="Nombre de la empresa o institución"
            required
            error={state.fieldErrors.institutionName}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              id="inst-contact-name"
              name="contactName"
              label="Persona de contacto"
              required
              autoComplete="name"
              error={state.fieldErrors.contactName}
            />
            <Input
              id="inst-role"
              name="role"
              label="Cargo"
              required
              error={state.fieldErrors.role}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              id="inst-email"
              name="email"
              type="email"
              label="Correo electrónico institucional"
              required
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              error={state.fieldErrors.email}
            />
            <Select
              id="inst-program"
              name="programInterest"
              label="Programa de interés"
              defaultValue="legado-activo"
              error={state.fieldErrors.programInterest}
            >
              <option value="legado-activo">
                Legado Activo / Escuela de Saberes Mineros
              </option>
              <option value="convenio-membresias">
                Financiamiento de membresías
              </option>
              <option value="encuentro-entre-aguas">
                Encuentro Entre Aguas (comunidad)
              </option>
              <option value="talleres">Talleres de autocuidado y familias</option>
              <option value="otro">Otro / convenio anual</option>
            </Select>
          </div>
          <Input
            id="inst-coverage"
            name="coverage"
            label="Cobertura aproximada (opcional)"
            placeholder="Ej.: 30 a 50 trabajadores o familias"
            error={state.fieldErrors.coverage}
          />
          <Textarea
            id="inst-requirements"
            name="requirements"
            label="Requerimientos"
            required
            rows={4}
            placeholder="Cuéntanos el contexto, objetivos y plazos estimados."
            error={state.fieldErrors.requirements}
          />
        </>
      )}

      <PrivacyConsent
        id={`privacy-${type}`}
        error={state.fieldErrors.acceptedPrivacy}
      />

      {state.status === "error" && state.message && (
        <Alert variant="danger">{state.message}</Alert>
      )}

      <Button type="submit" disabled={isPending} size="lg">
        {isPending ? "Enviando..." : "Enviar solicitud"}
      </Button>
    </form>
  );
}

export function ContactTabs({ initialType }: { initialType: ContactType }) {
  const [activeType, setActiveType] = useState<ContactType>(initialType);
  const currentTab = TABS.find((t) => t.id === activeType) ?? TABS[0];

  return (
    <div>
      <div
        role="group"
        aria-label="Tipo de consulta"
        className="flex flex-wrap gap-2"
      >
        {TABS.map((tab) => {
          const active = tab.id === activeType;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveType(tab.id)}
              className={
                active
                  ? "min-h-12 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white"
                  : "min-h-12 rounded-xl border border-border-strong bg-surface-card px-5 py-3 text-sm font-medium text-ink hover:bg-surface-muted"
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <Card key={activeType} className="cbc-panel-enter mt-6 p-6 md:p-8">
        <h2 className="text-xl font-bold text-ink">{currentTab.label}</h2>
        <p className="mt-1 mb-6 text-sm text-ink-muted">
          {currentTab.description}
        </p>
        <ContactFormBody type={activeType} />
      </Card>
    </div>
  );
}
