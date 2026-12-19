import { describe, expect, it } from "vitest";
import {
  MEMORY_DIFFICULTIES,
  createMemoryState,
  flipMemoryCard,
  getMemoryPairsForDifficulty,
  isMemoryGameWon,
  resolveMemoryMismatch,
} from "@/features/games/memory-engine";

// Generador determinista para tests (no altera el orden)
const identityRng = () => 0.99;

describe("features/games/memory-engine", () => {
  it("soporta 3 niveles de dificultad (calma 4, desafio 6, experto 8 pares)", () => {
    expect(MEMORY_DIFFICULTIES).toHaveLength(3);
    expect(getMemoryPairsForDifficulty("calma")).toBe(4);
    expect(getMemoryPairsForDifficulty("desafio")).toBe(6);
    expect(getMemoryPairsForDifficulty("experto")).toBe(8);

    const expertState = createMemoryState(
      getMemoryPairsForDifficulty("experto"),
      identityRng
    );
    expect(expertState.cards).toHaveLength(16);
  });

  it("crea un tablero con el doble de cartas según la cantidad de pares", () => {
    const state = createMemoryState(4, identityRng);
    expect(state.cards).toHaveLength(8);
    expect(state.moves).toBe(0);
    expect(state.flippedIds).toEqual([]);
    expect(state.isMismatch).toBe(false);
    expect(isMemoryGameWon(state)).toBe(false);
  });

  it("marca un par como encontrado cuando coinciden sus pairId", () => {
    let state = createMemoryState(4, identityRng);
    const first = state.cards[0];
    const match = state.cards.find(
      (c) => c.pairId === first.pairId && c.id !== first.id
    )!;

    state = flipMemoryCard(state, first.id);
    expect(state.flippedIds).toEqual([first.id]);
    expect(state.moves).toBe(0);

    state = flipMemoryCard(state, match.id);
    expect(state.moves).toBe(1);
    expect(state.isMismatch).toBe(false);
    expect(state.flippedIds).toEqual([]);
    expect(state.cards.filter((c) => c.matched)).toHaveLength(2);
  });

  it("marca mismatch cuando dos cartas no coinciden y permite voltearlas de vuelta", () => {
    let state = createMemoryState(4, identityRng);
    const first = state.cards[0];
    const other = state.cards.find((c) => c.pairId !== first.pairId)!;

    state = flipMemoryCard(state, first.id);
    state = flipMemoryCard(state, other.id);

    expect(state.moves).toBe(1);
    expect(state.isMismatch).toBe(true);
    expect(state.flippedIds).toEqual([first.id, other.id]);

    // Ignora clics mientras hay mismatch sin resolver
    const third = state.cards.find(
      (c) => c.id !== first.id && c.id !== other.id
    )!;
    expect(flipMemoryCard(state, third.id)).toBe(state);

    // Resuelve el mismatch
    const resolved = resolveMemoryMismatch(state);
    expect(resolved.isMismatch).toBe(false);
    expect(resolved.flippedIds).toEqual([]);
  });

  it("ignora voltear la misma carta dos veces o una carta ya emparejada", () => {
    let state = createMemoryState(4, identityRng);
    const first = state.cards[0];
    state = flipMemoryCard(state, first.id);
    expect(flipMemoryCard(state, first.id)).toBe(state);
    expect(flipMemoryCard(state, "no-existe")).toBe(state);
  });

  it("detecta victoria cuando todos los pares están emparejados", () => {
    let state = createMemoryState(2, identityRng);
    const pairIds = Array.from(new Set(state.cards.map((c) => c.pairId)));

    for (const pairId of pairIds) {
      const [a, b] = state.cards.filter((c) => c.pairId === pairId);
      state = flipMemoryCard(state, a.id);
      state = flipMemoryCard(state, b.id);
    }

    expect(isMemoryGameWon(state)).toBe(true);
  });
});
