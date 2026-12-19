import { expect, test } from "@playwright/test";

test.describe("Flujos críticos de CBC y Mi CBC", () => {
  test("navegación desde portada hacia Metodología (escritorio y menú overlay móvil)", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Tu historia continúa/i,
      })
    ).toBeVisible();

    if (isMobile) {
      await page.getByRole("button", { name: /Abrir menú principal/i }).click();
      const dialog = page.getByRole("dialog", { name: /Menú principal/i });
      await expect(dialog).toBeVisible();
      await dialog.getByRole("link", { name: "Metodología" }).click();
    } else {
      await page
        .getByRole("navigation", { name: "Principal" })
        .getByRole("link", { name: "Metodología" })
        .click();
    }

    await expect(page).toHaveURL(/\/metodologia$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Tu vida, tus decisiones, tu plan/i,
      })
    ).toBeVisible();
  });

  test("completar un juego suma puntos persistentes en Mi CBC y permite reiniciar ejemplo", async ({
    page,
  }) => {
    await page.goto("/mi-cbc/ludoteca/mi-ruta-por-la-ciudad");

    // Cambiar a nivel Calma (3 paradas: Consultorio -> Farmacia -> Panadería)
    await page.getByRole("button", { name: /Calma \(3 paradas\)/i }).click();
    await page.getByRole("button", { name: /Consultorio/i }).click();
    await page.getByRole("button", { name: /Farmacia/i }).click();
    await page.getByRole("button", { name: /Panadería/i }).click();
    await page.getByRole("button", { name: /Comprobar recorrido/i }).click();

    await expect(
      page.getByText(/Recorrido planificado con éxito/i)
    ).toBeVisible();

    // Verificar persistencia en Mis puntos tras navegar y recargar
    await page.goto("/mi-cbc/puntos");
    await expect(page.getByText("45 pts")).toBeVisible();

    await page.reload();
    await expect(page.getByText("45 pts")).toBeVisible();

    // Reiniciar datos de ejemplo vuelve a 35 pts
    await page.getByRole("button", { name: /Reiniciar ejemplo/i }).click();
    await expect(page.getByText("35 pts")).toBeVisible();
  });

  test("formulario de contacto (Personas) valida y confirma en modo prototipo", async ({
    page,
  }) => {
    await page.goto("/contacto?tipo=personas");

    await page.getByLabel(/Nombre completo/i).fill("Elena Morales");
    await page
      .getByLabel(/Teléfono o correo electrónico/i)
      .fill("elena@ejemplo.cl");
    await page.getByLabel(/Comuna/i).fill("Antofagasta");
    await page
      .getByLabel(/Mensaje \(opcional\)/i)
      .fill("Quisiera conocer los horarios de Mi Plan de Bienestar Cerebral.");
    await page.getByRole("checkbox").check();

    await page.getByRole("button", { name: /Enviar solicitud/i }).click();

    await expect(page.getByText(/Solicitud recibida/i)).toBeVisible();
  });
});
