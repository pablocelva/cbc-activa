import { describe, expect, it } from "vitest";
import {
  ACTIVITIES_CATALOG,
  ACTIVITY_CATEGORIES,
  filterActivitiesByCategory,
} from "@/lib/activities-catalog";

describe("lib/activities-catalog", () => {
  it("contiene exactamente 24 actividades distribuidas en 6 categorías (4 por área)", () => {
    expect(ACTIVITY_CATEGORIES).toHaveLength(6);
    expect(ACTIVITIES_CATALOG).toHaveLength(24);

    for (const category of ACTIVITY_CATEGORIES) {
      const items = filterActivitiesByCategory(category.id);
      expect(items).toHaveLength(4);
    }
  });

  it("tiene identificadores únicos para cada actividad", () => {
    const ids = new Set(ACTIVITIES_CATALOG.map((item) => item.id));
    expect(ids.size).toBe(24);
  });

  it("retorna todas las actividades cuando el filtro es 'all' o vacío", () => {
    expect(filterActivitiesByCategory("all")).toHaveLength(24);
    expect(filterActivitiesByCategory("")).toHaveLength(24);
  });

  it("retorna arreglo vacío para una categoría inexistente", () => {
    expect(filterActivitiesByCategory("inexistente")).toEqual([]);
  });
});
