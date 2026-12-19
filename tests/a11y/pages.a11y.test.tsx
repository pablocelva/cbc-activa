import { render } from "@testing-library/react";
import { describe, it, vi } from "vitest";

vi.mock("@/features/auth/actions", () => ({
  signUpDemo: vi.fn(),
  signIn: vi.fn(),
  signOut: vi.fn(),
}));
import EmpresasYConveniosPage from "@/app/(public)/empresas-y-convenios/page";
import MetodologiaPage from "@/app/(public)/metodologia/page";
import PersonasYFamiliasPage from "@/app/(public)/personas-y-familias/page";
import PreguntasFrecuentesPage from "@/app/(public)/preguntas-frecuentes/page";
import QuienesSomosPage from "@/app/(public)/quienes-somos/page";
import RegistroPage from "@/app/(public)/registro/page";
import DimensionesPage from "@/app/(portal)/mi-cbc/dimensiones/page";
import LudotecaPage from "@/app/(portal)/mi-cbc/ludoteca/page";
import MiCbcHomePage from "@/app/(portal)/mi-cbc/page";
import PuntosYCanjesPage from "@/app/(portal)/mi-cbc/puntos/page";
import { ContactTabs } from "@/features/contact/components/ContactTabs";
import { ConnectionsGame } from "@/features/games/components/ConnectionsGame";
import { MemoryGame } from "@/features/games/components/MemoryGame";
import { RouteGame } from "@/features/games/components/RouteGame";
import { StoriesGame } from "@/features/games/components/StoriesGame";
import { WordsGame } from "@/features/games/components/WordsGame";
import { expectNoA11yViolations } from "./axe";

describe("Accesibilidad — páginas públicas y prototipo Mi CBC", () => {
  const staticPages = [
    ["Quiénes somos", <QuienesSomosPage key="qs" />],
    ["Metodología", <MetodologiaPage key="met" />],
    ["Personas y familias (con catálogo)", <PersonasYFamiliasPage key="pf" />],
    ["Empresas y convenios", <EmpresasYConveniosPage key="ec" />],
    ["Preguntas frecuentes", <PreguntasFrecuentesPage key="faq" />],
    ["Registro", <RegistroPage key="reg" />],
    ["Mi CBC — Inicio", <MiCbcHomePage key="mc" />],
    ["Mi CBC — Dimensiones y PIEA", <DimensionesPage key="dim" />],
    ["Mi CBC — Ludoteca", <LudotecaPage key="lud" />],
    ["Mi CBC — Puntos y canjes", <PuntosYCanjesPage key="pts" />],
  ] as const;

  for (const [name, element] of staticPages) {
    it(`${name} no tiene violaciones de axe-core`, async () => {
      const { container } = render(
        <main id="contenido-principal">{element}</main>
      );
      await expectNoA11yViolations(container);
    });
  }

  it.each(["personas", "comunidad", "instituciones"] as const)(
    "Contacto (%s) no tiene violaciones de axe-core",
    async (type) => {
      const { container } = render(
        <main id="contenido-principal">
          <h1>Contacto</h1>
          <ContactTabs initialType={type} />
        </main>
      );
      await expectNoA11yViolations(container);
    }
  );

  it("Juego Memorias de nuestra costa no tiene violaciones de axe-core", async () => {
    const { container } = render(
      <main id="contenido-principal">
        <h1>Memorias de nuestra costa</h1>
        <MemoryGame />
      </main>
    );
    await expectNoA11yViolations(container);
  });

  it("Juego Palabras del norte no tiene violaciones de axe-core", async () => {
    const { container } = render(
      <main id="contenido-principal">
        <h1>Palabras del norte</h1>
        <WordsGame />
      </main>
    );
    await expectNoA11yViolations(container);
  });

  it("Juego Conexiones no tiene violaciones de axe-core", async () => {
    const { container } = render(
      <main id="contenido-principal">
        <h1>Conexiones</h1>
        <ConnectionsGame />
      </main>
    );
    await expectNoA11yViolations(container);
  });

  it("Juego Historias desordenadas no tiene violaciones de axe-core", async () => {
    const { container } = render(
      <main id="contenido-principal">
        <h1>Historias desordenadas</h1>
        <StoriesGame />
      </main>
    );
    await expectNoA11yViolations(container);
  });

  it("Juego Mi ruta por la ciudad no tiene violaciones de axe-core", async () => {
    const { container } = render(
      <main id="contenido-principal">
        <h1>Mi ruta por la ciudad</h1>
        <RouteGame />
      </main>
    );
    await expectNoA11yViolations(container);
  });
});
