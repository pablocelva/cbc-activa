import axe from "axe-core";
import { expect } from "vitest";

export async function expectNoA11yViolations(container: HTMLElement) {
  const results = await axe.run(container, {
    rules: {
      // jsdom no renderiza CSS ni canvas para calcular contraste real;
      // el contraste se audita en navegador real (Playwright/DevTools).
      "color-contrast": { enabled: false },
    },
  });

  const summary = results.violations.map(
    (v) => `[${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} nodo/s)`
  );

  expect(summary, summary.join("\n")).toEqual([]);
}
