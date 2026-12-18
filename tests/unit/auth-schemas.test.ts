import { describe, expect, it } from "vitest";
import { loginSchema, registerSchema } from "@/features/auth/schemas";

describe("loginSchema", () => {
  it("acepta y normaliza credenciales válidas", () => {
    const result = loginSchema.safeParse({
      email: "  admin@cbc.cl ",
      password: "secreto-123",
    });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data).toEqual({
      email: "admin@cbc.cl",
      password: "secreto-123",
    });
  });

  it("rechaza correo vacío o con formato inválido", () => {
    expect(
      loginSchema.safeParse({ email: "   ", password: "123" }).success
    ).toBe(false);
    expect(
      loginSchema.safeParse({ email: "no-valido", password: "123" }).success
    ).toBe(false);
  });

  it("rechaza contraseña vacía", () => {
    expect(
      loginSchema.safeParse({ email: "admin@cbc.cl", password: "" }).success
    ).toBe(false);
  });
});

describe("registerSchema", () => {
  const valid = {
    fullName: "  Elena Morales ",
    email: "elena@example.cl",
    password: "clave-segura-123",
    confirmPassword: "clave-segura-123",
    acceptedConsent: true,
  };

  it("acepta un registro válido con consentimiento", () => {
    const res = registerSchema.safeParse(valid);
    expect(res.success).toBe(true);
    if (!res.success) return;
    expect(res.data.fullName).toBe("Elena Morales");
  });

  it("rechaza contraseña corta, distinta confirmación o sin consentimiento", () => {
    expect(
      registerSchema.safeParse({ ...valid, password: "123", confirmPassword: "123" })
        .success
    ).toBe(false);
    expect(
      registerSchema.safeParse({ ...valid, confirmPassword: "otra" }).success
    ).toBe(false);
    expect(
      registerSchema.safeParse({ ...valid, acceptedConsent: false }).success
    ).toBe(false);
  });
});
