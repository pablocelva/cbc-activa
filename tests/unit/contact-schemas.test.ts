import { describe, expect, it } from "vitest";
import {
  communityContactSchema,
  institutionContactSchema,
  mapContactFieldErrors,
  personContactSchema,
  resolveContactType,
} from "@/features/contact/schemas";

describe("features/contact/schemas", () => {
  it("normaliza el tipo de contacto desde query param", () => {
    expect(resolveContactType("personas")).toBe("personas");
    expect(resolveContactType("comunidad")).toBe("comunidad");
    expect(resolveContactType("instituciones")).toBe("instituciones");
    expect(resolveContactType("otro")).toBe("personas");
    expect(resolveContactType(undefined)).toBe("personas");
  });

  describe("personContactSchema", () => {
    it("acepta una consulta válida de persona o familiar", () => {
      const res = personContactSchema.safeParse({
        name: "  Rosa Pérez ",
        contact: "+56 9 8765 4321",
        commune: "Antofagasta",
        inquiryFor: "family",
        message: "Quisiera más información sobre el Plan Básico.",
        acceptedPrivacy: true,
      });
      expect(res.success).toBe(true);
      if (!res.success) return;
      expect(res.data.name).toBe("Rosa Pérez");
    });

    it("rechaza si falta nombre, contacto, comuna o autorización de privacidad", () => {
      const res = personContactSchema.safeParse({
        name: "",
        contact: "123",
        commune: "",
        inquiryFor: "self",
        message: "",
        acceptedPrivacy: false,
      });
      expect(res.success).toBe(false);
      if (res.success) return;
      const errors = mapContactFieldErrors(res.error.issues);
      expect(errors.name).toBeDefined();
      expect(errors.contact).toBeDefined();
      expect(errors.commune).toBeDefined();
      expect(errors.acceptedPrivacy).toBeDefined();
    });
  });

  describe("communityContactSchema", () => {
    it("acepta una solicitud válida con organización opcional", () => {
      const res = communityContactSchema.safeParse({
        name: "Juan Soto",
        organization: "",
        contact: "juan@example.cl",
        interestType: "participate",
        message: "",
        acceptedPrivacy: true,
      });
      expect(res.success).toBe(true);
      if (!res.success) return;
      expect(res.data.organization).toBeNull();
    });

    it("rechaza sin autorización de privacidad ni tipo de interés válido", () => {
      const res = communityContactSchema.safeParse({
        name: "Juan Soto",
        organization: "JJVV Norte",
        contact: "juan@example.cl",
        interestType: "invalido",
        message: "",
        acceptedPrivacy: false,
      });
      expect(res.success).toBe(false);
    });
  });

  describe("institutionContactSchema", () => {
    it("acepta una solicitud institucional válida", () => {
      const res = institutionContactSchema.safeParse({
        institutionName: "Fundación Ejemplo",
        contactName: "Carla Díaz",
        role: "Jefa de Personas",
        email: "carla@ejemplo.cl",
        programInterest: "legado-activo",
        coverage: "50 trabajadores",
        requirements: "Buscamos acompañamiento para transición a la jubilación.",
        acceptedPrivacy: true,
      });
      expect(res.success).toBe(true);
    });

    it("rechaza correo inválido y requerimientos demasiado cortos", () => {
      const res = institutionContactSchema.safeParse({
        institutionName: "Empresa",
        contactName: "Carla",
        role: "RRHH",
        email: "no-es-correo",
        programInterest: "legado-activo",
        coverage: "",
        requirements: "hola",
        acceptedPrivacy: true,
      });
      expect(res.success).toBe(false);
      if (res.success) return;
      const errors = mapContactFieldErrors(res.error.issues);
      expect(errors.email).toBeDefined();
      expect(errors.requirements).toBeDefined();
    });
  });
});
