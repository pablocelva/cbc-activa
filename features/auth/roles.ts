import type { ActiveMembership, InstitutionRole } from "./types";

const ROLE_PRIORITY: Record<InstitutionRole, number> = {
  admin: 0,
  professional: 1,
  family: 2,
  senior: 3,
};

const VALID_ROLES = new Set<InstitutionRole>([
  "admin",
  "professional",
  "senior",
  "family",
]);

export function isInstitutionRole(value: unknown): value is InstitutionRole {
  return typeof value === "string" && VALID_ROLES.has(value as InstitutionRole);
}

export function hasRole(
  role: InstitutionRole,
  allowedRoles: readonly InstitutionRole[]
): boolean {
  return allowedRoles.includes(role);
}

/**
 * Ruta inicial tras iniciar sesión según el rol principal.
 * Cuando existan vistas dedicadas para `senior` y `family`, actualizar aquí.
 */
export function getHomeRouteForRole(role: InstitutionRole): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "professional":
      return "/personas-mayores";
    case "family":
    case "senior":
      return "/";
  }
}

/**
 * Selecciona la membresía principal cuando un usuario pertenece a más de una institución,
 * priorizando el rol de mayor alcance hasta que exista un selector manual de institución.
 */
export function resolvePrimaryMembership(
  memberships: readonly ActiveMembership[]
): ActiveMembership | null {
  if (memberships.length === 0) return null;

  return [...memberships].sort(
    (a, b) => ROLE_PRIORITY[a.role] - ROLE_PRIORITY[b.role]
  )[0];
}
