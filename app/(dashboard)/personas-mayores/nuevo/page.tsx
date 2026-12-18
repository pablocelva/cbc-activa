"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Alert } from "@/components/ui/Alert";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/client";

export default function NuevoPerfilPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!form.first_name.trim() || !form.last_name.trim() || !form.birth_date) {
      setError("Completa los nombres, apellidos y fecha de nacimiento.");
      return;
    }

    if (new Date(form.birth_date + "T00:00:00") > new Date()) {
      setError("La fecha de nacimiento no puede ser futura.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setError("Tu sesión no está activa. Vuelve a iniciar sesión.");
        return;
      }

      const { data: memberships, error: membershipError } = await supabase
        .from("institution_memberships")
        .select("institution_id")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .eq("membership_status", "active")
        .limit(2);

      if (membershipError) {
        setError("No se pudo verificar tu institución. Inténtalo nuevamente.");
        return;
      }

      if (!memberships || memberships.length !== 1) {
        setError(
          "No se pudo determinar una institución administrable para este usuario."
        );
        return;
      }

      const interests = form.interests
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      const { error: insertError } = await supabase
        .from("senior_profiles")
        .insert({
          institution_id: memberships[0].institution_id,
          created_by: user.id,
          first_name: form.first_name.trim(),
          last_name: form.last_name.trim(),
          preferred_name: form.preferred_name.trim() || null,
          birth_date: form.birth_date,
          phone: form.phone.trim() || null,
          email: form.email.trim() || null,
          commune: form.commune.trim() || null,
          region: form.region.trim() || null,
          interests,
          preferred_contact_channel: form.preferred_contact_channel || null,
          participation_modality: form.participation_modality || null,
        });

      if (insertError) {
        setError("No fue posible guardar el perfil. Inténtalo nuevamente.");
        return;
      }

      router.push("/personas-mayores");
      router.refresh();
    } catch {
      setError("No fue posible guardar el perfil. Inténtalo nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/personas-mayores"
        className="mb-6 inline-block text-sm font-medium text-brand hover:underline"
      >
        <span aria-hidden="true">←</span> Volver a personas mayores
      </Link>

      <header className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">
          CBC Activa · Registro
        </p>
        <h1 className="text-3xl font-bold text-ink">
          Registrar persona mayor
        </h1>
        <p className="mt-2 text-ink-muted">
          Completa los datos básicos para preparar su perfil de participación.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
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
              required
              autoComplete="given-name"
            />

            <Input
              id="senior-last-name"
              name="last_name"
              label="Apellidos"
              value={form.last_name}
              onChange={(e) => updateField("last_name", e.target.value)}
              required
              autoComplete="family-name"
            />

            <Input
              id="senior-preferred-name"
              name="preferred_name"
              label="Nombre preferido"
              value={form.preferred_name}
              onChange={(e) => updateField("preferred_name", e.target.value)}
              placeholder="¿Cómo prefiere que le llamen?"
            />

            <Input
              id="senior-birth-date"
              name="birth_date"
              type="date"
              label="Fecha de nacimiento"
              value={form.birth_date}
              onChange={(e) => updateField("birth_date", e.target.value)}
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
              autoComplete="tel"
            />

            <Input
              id="senior-email"
              name="email"
              type="email"
              label="Correo electrónico"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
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
            />

            <Input
              id="senior-region"
              name="region"
              label="Región"
              value={form.region}
              onChange={(e) => updateField("region", e.target.value)}
            />

            <Select
              id="senior-contact-channel"
              name="preferred_contact_channel"
              label="Canal de contacto preferido"
              value={form.preferred_contact_channel}
              onChange={(e) =>
                updateField("preferred_contact_channel", e.target.value)
              }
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
            placeholder="Ej.: música, lectura, jardinería, caminatas"
          />
        </fieldset>

        <Alert
          variant="warning"
          title="Consentimiento y participación"
          className="p-6"
        >
          <p>
            Este registro crea un perfil preliminar. No representa por sí mismo
            la aceptación de la persona mayor ni autoriza el acceso de
            familiares a su información. El consentimiento deberá obtenerse y
            registrarse mediante un procedimiento específico.
          </p>
          <p className="mt-3 font-medium">
            El perfil se guardará con consentimiento pendiente.
          </p>
        </Alert>

        {error && <Alert variant="danger">{error}</Alert>}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/personas-mayores"
            className={buttonStyles({ variant: "secondary", size: "lg" })}
          >
            Cancelar
          </Link>

          <Button type="submit" disabled={loading}>
            {loading ? "Guardando..." : "Guardar perfil preliminar"}
          </Button>
        </div>
      </form>
    </div>
  );
}
