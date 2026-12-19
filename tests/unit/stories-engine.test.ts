import { describe, expect, it } from "vitest";
import {
  STORIES_DIFFICULTIES,
  applyStoryHint,
  checkStoryOrder,
  createStoriesState,
  isStoriesGameWon,
  moveStoryStep,
} from "@/features/games/stories-engine";

const identityRng = () => 0.99;

describe("features/games/stories-engine", () => {
  it("soporta 3 niveles de dificultad con 4, 5 y 6 pasos desordenados", () => {
    expect(STORIES_DIFFICULTIES).toHaveLength(3);

    const calma = createStoriesState("calma", identityRng);
    const desafio = createStoriesState("desafio", identityRng);
    const experto = createStoriesState("experto", identityRng);

    expect(calma.steps).toHaveLength(4);
    expect(desafio.steps).toHaveLength(5);
    expect(experto.steps).toHaveLength(6);

    // Nunca entrega la historia ya resuelta al comenzar
    expect(calma.steps.every((s, idx) => s.correctOrder === idx + 1)).toBe(
      false
    );
    expect(isStoriesGameWon(calma)).toBe(false);
  });

  it("permite subir y bajar pasos ignorando movimientos fuera de rango", () => {
    const initial = createStoriesState("calma", identityRng);

    // No puede subir el primero ni bajar el último
    expect(moveStoryStep(initial, 0, "up")).toBe(initial);
    expect(
      moveStoryStep(initial, initial.steps.length - 1, "down")
    ).toBe(initial);

    const moved = moveStoryStep(initial, 0, "down");
    expect(moved.steps[0].id).toBe(initial.steps[1].id);
    expect(moved.steps[1].id).toBe(initial.steps[0].id);

    const movedBack = moveStoryStep(moved, 1, "up");
    expect(movedBack.steps[0].id).toBe(initial.steps[0].id);
  });

  it("cuenta pasos bien ubicados al comprobar y resuelve la historia con pistas hasta ganar", () => {
    let state = createStoriesState("calma", identityRng);

    state = checkStoryOrder(state);
    expect(state.attempts).toBe(1);
    expect(state.feedback).toBe("partial");
    expect(state.correctPositions).toBeLessThan(state.steps.length);

    // Aplicar pistas hasta que todos los pasos queden en orden
    for (let i = 0; i < state.steps.length; i += 1) {
      state = applyStoryHint(state);
    }

    state = checkStoryOrder(state);
    expect(state.feedback).toBe("won");
    expect(state.correctPositions).toBe(state.steps.length);
    expect(isStoriesGameWon(state)).toBe(true);
  });
});
