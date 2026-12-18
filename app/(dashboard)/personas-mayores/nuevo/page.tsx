
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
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

  function updateField(field: string, value: string) {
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
          preferred_contact_channel:
            form.preferred_contact_channel || null,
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

  const inputClass =
    "mt-1 min-h-12 w-full rounded-lg border border-gray-500 bg-white px-3 py-3 text-base text-gray-900";

  const labelClass = "block text-sm font-medium text-gray-800";

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <main
        id="contenido-principal"
        tabIndex={-1}
        className="flex-1 px-4 py-8 md:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <Link
            href="/personas-mayores"
            className="mb-6 inline-block text-sm font-medium text-teal-800 hover:underline"
          >
            <span aria-hidden="true">←</span> Volver a personas mayores
          </Link>

          <header className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-teal-800">
              CBC Activa · Registro
            </p>
            <h1 className="text-3xl font-bold text-gray-900">
              Registrar persona mayor
            </h1>
            <p className="mt-2 text-gray-700">
              Completa los datos básicos para preparar su perfil de participación.
            </p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            <fieldset className="rounded-xl border border-gray-200 bg-white p-6">
              <legend className="mb-5 text-xl font-semibold text-gray-900">
                1. Datos personales
              </legend>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="senior-first-name" className={labelClass}>
                    Nombres <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="senior-first-name"
                    name="first_name"
                    className={inputClass}
                    value={form.first_name}
                    onChange={(e) => updateField("first_name", e.target.value)}
                    required
                    autoComplete="given-name"
                  />
                </div>

                <div>
                  <label htmlFor="senior-last-name" className={labelClass}>
                    Apellidos <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="senior-last-name"
                    name="last_name"
                    className={inputClass}
                    value={form.last_name}
                    onChange={(e) => updateField("last_name", e.target.value)}
                    required
                    autoComplete="family-name"
                  />
                </div>

                <div>
                  <label htmlFor="senior-preferred-name" className={labelClass}>
                    Nombre preferido
                  </label>
                  <input
                    id="senior-preferred-name"
                    name="preferred_name"
                    className={inputClass}
                    value={form.preferred_name}
                    onChange={(e) =>
                      updateField("preferred_name", e.target.value)
                    }
                    placeholder="¿Cómo prefiere que le llamen?"
                  />
                </div>

                <div>
                  <label htmlFor="senior-birth-date" className={labelClass}>
                    Fecha de nacimiento <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="senior-birth-date"
                    name="birth_date"
                    type="date"
                    className={inputClass}
                    value={form.birth_date}
                    onChange={(e) => updateField("birth_date", e.target.value)}
                    max="9999-12-31"
                    required
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="rounded-xl border border-gray-200 bg-white p-6">
              <legend className="mb-5 text-xl font-semibold text-gray-900">
                2. Contacto y ubicación
              </legend>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="senior-phone" className={labelClass}>
                    Teléfono
                  </label>
                  <input
                    id="senior-phone"
                    name="phone"
                    type="tel"
                    className={inputClass}
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    autoComplete="tel"
                  />
                </div>

                <div>
                  <label htmlFor="senior-email" className={labelClass}>
                    Correo electrónico
                  </label>
                  <input
                    id="senior-email"
                    name="email"
                    type="email"
                    className={inputClass}
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                  />
                </div>

                <div>
                  <label htmlFor="senior-commune" className={labelClass}>
                    Comuna
                  </label>
                  <input
                    id="senior-commune"
                    name="commune"
                    className={inputClass}
                    value={form.commune}
                    onChange={(e) => updateField("commune", e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="senior-region" className={labelClass}>
                    Región
                  </label>
                  <input
                    id="senior-region"
                    name="region"
                    className={inputClass}
                    value={form.region}
                    onChange={(e) => updateField("region", e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="senior-contact-channel"
                    className={labelClass}
                  >
                    Canal de contacto preferido
                  </label>
                  <select
                    id="senior-contact-channel"
                    name="preferred_contact_channel"
                    className={inputClass}
                    value={form.preferred_contact_channel}
                    onChange={(e) =>
                      updateField("preferred_contact_channel", e.target.value)
                    }
                  >
                    <option value="">Seleccionar</option>
                    <option value="phone">Teléfono</option>
                    <option value="email">Correo electrónico</option>
                    <option value="family">
                      A través de un familiar autorizado
                    </option>
                    <option value="in_person">Presencial</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="senior-modality" className={labelClass}>
                    Modalidad de participación
                  </label>
                  <select
                    id="senior-modality"
                    name="participation_modality"
                    className={inputClass}
                    value={form.participation_modality}
                    onChange={(e) =>
                      updateField("participation_modality", e.target.value)
                    }
                  >
                    <option value="">Seleccionar</option>
                    <option value="individual">Individual</option>
                    <option value="group">Grupal</option>
                    <option value="both">Ambas</option>
                  </select>
                </div>
              </div>
            </fieldset>

            <fieldset className="rounded-xl border border-gray-200 bg-white p-6">
              <legend className="mb-2 text-xl font-semibold text-gray-900">
                3. Intereses personales
              </legend>
              <p id="senior-interests-help" className="mb-4 text-sm text-gray-600">
                Registra intereses o actividades que le gustaría realizar.
                Sepáralos mediante comas.
              </p>

              <label htmlFor="senior-interests" className={labelClass}>
                Intereses
              </label>
              <textarea
                id="senior-interests"
                name="interests"
                className={inputClass}
                rows={3}
                aria-describedby="senior-interests-help"
                value={form.interests}
                onChange={(e) => updateField("interests", e.target.value)}
                placeholder="Ej.: música, lectura, jardinería, caminatas"
              />
            </fieldset>

            <section className="rounded-xl border border-amber-200 bg-amber-50 p-6">
              <h2 className="font-semibold text-amber-900">
                Consentimiento y participación
              </h2>
              <p className="mt-2 text-sm leading-6 text-amber-900">
                Este registro crea un perfil preliminar. No representa por sí
                mismo la aceptación de la persona mayor ni autoriza el acceso
                de familiares a su información. El consentimiento deberá
                obtenerse y registrarse mediante un procedimiento específico.
              </p>
              <p className="mt-3 text-sm font-medium text-amber-900">
                El perfil se guardará con consentimiento pendiente.
              </p>
            </section>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
              >
                {error}
              </div>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Link
                href="/personas-mayores"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-gray-400 bg-white px-5 py-3 text-base font-medium text-gray-800 hover:bg-gray-50"
              >
                Cancelar
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="min-h-12 rounded-lg bg-teal-700 px-6 py-3 text-base font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Guardando..." : "Guardar perfil preliminar"}
              </button>
            </div>
          </form>
        </div>
      </main>

      <footer className="px-4 py-6 text-center text-xs text-gray-600">
        CBC Activa · Centro de Bienestar Cerebral
      </footer>
    </div>
  );
}
