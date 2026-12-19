import { describe, expect, it } from "vitest";
import {
  ROUTE_DIFFICULTIES,
  clearRouteSelection,
  createRouteState,
  isRouteGameWon,
  removeLastRouteStop,
  submitRoutePlan,
  toggleRouteStop,
} from "@/features/games/route-engine";

const identityRng = () => 0.99;

describe("features/games/route-engine", () => {
  it("crea desafíos de ruta con 3, 4 y 5 paradas según dificultad", () => {
    expect(ROUTE_DIFFICULTIES).toHaveLength(3);

    expect(createRouteState("calma", identityRng).stops).toHaveLength(3);
    expect(createRouteState("desafio", identityRng).stops).toHaveLength(4);
    expect(createRouteState("experto", identityRng).stops).toHaveLength(5);
  });

  it("permite agregar, quitar y limpiar paradas seleccionadas", () => {
    let state = createRouteState("calma", identityRng);
    const first = state.stops[0];
    const second = state.stops[1];

    state = toggleRouteStop(state, first.id);
    state = toggleRouteStop(state, second.id);
    expect(state.selectedIds).toEqual([first.id, second.id]);

    state = removeLastRouteStop(state);
    expect(state.selectedIds).toEqual([first.id]);

    state = clearRouteSelection(state);
    expect(state.selectedIds).toEqual([]);
  });

  it("indica una pista concreta cuando el orden rompe una regla y gana cuando el orden es correcto", () => {
    let state = createRouteState("calma", identityRng);

    // Ignora comprobar si faltan paradas
    expect(submitRoutePlan(state)).toBe(state);

    // Seleccionar en orden inverso (incorrecto)
    const reversed = [...state.stops].sort(
      (a, b) => b.correctOrder - a.correctOrder
    );
    for (const stop of reversed) {
      state = toggleRouteStop(state, stop.id);
    }
    state = submitRoutePlan(state);
    expect(state.feedback).toBe("incorrect");
    expect(state.feedbackMessage).toBeTruthy();
    expect(isRouteGameWon(state)).toBe(false);

    // Seleccionar en el orden correcto
    state = clearRouteSelection(state);
    const ordered = [...state.stops].sort(
      (a, b) => a.correctOrder - b.correctOrder
    );
    for (const stop of ordered) {
      state = toggleRouteStop(state, stop.id);
    }
    state = submitRoutePlan(state);
    expect(state.feedback).toBe("won");
    expect(isRouteGameWon(state)).toBe(true);
  });
});
