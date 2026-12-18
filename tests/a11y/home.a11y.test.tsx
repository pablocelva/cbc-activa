import { render } from "@testing-library/react";
import { describe, it } from "vitest";
import Home from "@/app/(public)/page";
import { expectNoA11yViolations } from "./axe";

describe("Home (/) — accesibilidad", () => {
  it("no tiene violaciones de axe-core (estructura, ARIA, landmarks)", async () => {
    const { container } = render(
      <main id="contenido-principal">
        <Home />
      </main>
    );
    await expectNoA11yViolations(container);
  });
});
