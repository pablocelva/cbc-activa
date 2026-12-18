import { describe, expect, it } from "vitest";
import { loginSchema } from "@/features/auth/schemas";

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
