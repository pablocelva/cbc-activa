import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES_TO_AUDIT = [
  "/",
  "/quienes-somos",
  "/metodologia",
  "/personas-y-familias",
  "/empresas-y-convenios",
  "/contacto",
  "/login",
  "/registro",
  "/mi-cbc",
  "/mi-cbc/ludoteca",
  "/mi-cbc/puntos",
] as const;

test.describe("Auditoría real WCAG 2.2 AA (incluye contraste en Chromium)", () => {
  for (const route of ROUTES_TO_AUDIT) {
    test(`${route} cumple WCAG 2.2 AA sin violaciones`, async ({ page }) => {
      await page.goto(route, { waitUntil: "networkidle" });

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();

      expect(
        results.violations,
        `Violaciones detectadas en ${route}: ${JSON.stringify(
          results.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            nodes: v.nodes.length,
          })),
          null,
          2
        )}`
      ).toEqual([]);
    });
  }
});
