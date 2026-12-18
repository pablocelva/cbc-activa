import { describe, expect, it } from "vitest";
import {
  createSeniorSchema,
  extractSeniorFormValues,
  mapZodFieldErrors,
} from "@/features/seniors/schemas";

const VALID_INPUT = {
  first_name: "  María ",
  last_name: " González ",
  preferred_name: "Maruja",
  birth_date: "1948-05-12",
  phone: "+56 9 1234 5678",
  email: "maria@example.cl",
  commune: "Providencia",
  region: "Metropolitana",
  interests: "música, lectura, , jardinería ",
  preferred_contact_channel: "phone",
  participation_modality: "group",
};

describe("createSeniorSchema", () => {
  it("normaliza y acepta un perfil válido", () => {
    const result = createSeniorSchema.safeParse(VALID_INPUT);
    expect(result.success).toBe(true);
    if (!result.success) return;

    expect(result.data.first_name).toBe("María");
    expect(result.data.last_name).toBe("González");
    expect(result.data.interests).toEqual(["música", "lectura", "jardinería"]);
  });

  it("convierte campos opcionales vacíos a null", () => {
    const result = createSeniorSchema.safeParse({
      ...VALID_INPUT,
      preferred_name: "   ",
      phone: "",
      email: "",
      commune: "",
      region: "",
      interests: "",
      preferred_contact_channel: "",
      participation_modality: "",
    });
    expect(result.success).toBe(true);
    if (!result.success) return;

    expect(result.data.preferred_name).toBeNull();
    expect(result.data.email).toBeNull();
    expect(result.data.preferred_contact_channel).toBeNull();
    expect(result.data.interests).toEqual([]);
  });

  it("rechaza fecha de nacimiento futura y correo inválido", () => {
    const result = createSeniorSchema.safeParse({
      ...VALID_INPUT,
      birth_date: "2999-01-01",
      email: "no-es-correo",
    });
    expect(result.success).toBe(false);
    if (result.success) return;

    const errors = mapZodFieldErrors(result.error.issues);
    expect(errors.birth_date).toBeDefined();
    expect(errors.email).toBeDefined();
  });

  it("rechaza campos obligatorios vacíos", () => {
    const result = createSeniorSchema.safeParse({
      ...VALID_INPUT,
      first_name: " ",
      last_name: "",
      birth_date: "",
    });
    expect(result.success).toBe(false);
    if (result.success) return;

    const errors = mapZodFieldErrors(result.error.issues);
    expect(errors.first_name).toBeDefined();
    expect(errors.last_name).toBeDefined();
    expect(errors.birth_date).toBeDefined();
  });

  it("extrae valores string desde FormData con fallback vacío", () => {
    const fd = new FormData();
    fd.set("first_name", "Elena");
    fd.set("last_name", "Rojas");
    const values = extractSeniorFormValues(fd);
    expect(values.first_name).toBe("Elena");
    expect(values.last_name).toBe("Rojas");
    expect(values.preferred_name).toBe("");
    expect(values.interests).toBe("");
  });
});
