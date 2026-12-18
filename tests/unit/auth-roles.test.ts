import { describe, expect, it } from "vitest";
import {
  getHomeRouteForRole,
  hasRole,
  isInstitutionRole,
  resolvePrimaryMembership,
} from "@/features/auth/roles";
import type { ActiveMembership } from "@/features/auth/types";

const makeMembership = (
  institutionId: string,
  role: ActiveMembership["role"]
): ActiveMembership => ({
  institutionId,
  role,
  institution: { name: `Inst ${institutionId}`, slug: institutionId, status: "active" },
});

describe("features/auth/roles", () => {
  it("valida roles conocidos", () => {
    expect(isInstitutionRole("admin")).toBe(true);
    expect(isInstitutionRole("professional")).toBe(true);
    expect(isInstitutionRole("superadmin")).toBe(false);
    expect(isInstitutionRole(null)).toBe(false);
  });

  it("evalúa pertenencia a roles permitidos", () => {
    expect(hasRole("admin", ["admin", "professional"])).toBe(true);
    expect(hasRole("senior", ["admin", "professional"])).toBe(false);
  });

  it("retorna la ruta inicial esperada según el rol", () => {
    expect(getHomeRouteForRole("admin")).toBe("/admin");
    expect(getHomeRouteForRole("professional")).toBe("/personas-mayores");
    expect(getHomeRouteForRole("family")).toBe("/");
    expect(getHomeRouteForRole("senior")).toBe("/");
  });

  it("prioriza admin > professional > family > senior con múltiples instituciones", () => {
    expect(resolvePrimaryMembership([])).toBeNull();

    const list = [
      makeMembership("a", "senior"),
      makeMembership("b", "professional"),
      makeMembership("c", "admin"),
    ];
    expect(resolvePrimaryMembership(list)?.institutionId).toBe("c");

    const noAdmin = [
      makeMembership("a", "family"),
      makeMembership("b", "professional"),
    ];
    expect(resolvePrimaryMembership(noAdmin)?.institutionId).toBe("b");
  });
});
