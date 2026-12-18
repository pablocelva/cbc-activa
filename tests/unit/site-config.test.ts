import { describe, expect, it } from "vitest";
import {
  ACTIVE_DIMENSIONS,
  DIMENSIONS_MANUAL_WEB,
  DIMENSIONS_PROMPT_MAESTRO,
} from "@/lib/dimensions";
import { PLANS, formatClp, getPublishedPlans } from "@/lib/plans";
import { siteConfig } from "@/lib/site-config";

describe("configuración centralizada de producto", () => {
  it("expone la marca principal CBC y el portal Mi CBC", () => {
    expect(siteConfig.brandName).toBe("CBC");
    expect(siteConfig.portalName).toBe("Mi CBC");
    expect(siteConfig.medicalDisclaimer.length).toBeGreaterThan(20);
  });

  it("publica solo Plan Básico inicialmente y mantiene Premium oculto", () => {
    expect(PLANS).toHaveLength(2);
    const published = getPublishedPlans();
    expect(published.map((p) => p.id)).toEqual(["basico"]);
    expect(published[0].priceClp).toBe(10990);
    expect(formatClp(10990)).toContain("10.990");
  });

  it("mantiene ambos catálogos de 6 dimensiones con prompt maestro activo", () => {
    expect(DIMENSIONS_PROMPT_MAESTRO).toHaveLength(6);
    expect(DIMENSIONS_MANUAL_WEB).toHaveLength(6);
    expect(ACTIVE_DIMENSIONS).toBe(DIMENSIONS_PROMPT_MAESTRO);
    expect(ACTIVE_DIMENSIONS[0].name).toBe("Bienestar cerebral");
  });
});
