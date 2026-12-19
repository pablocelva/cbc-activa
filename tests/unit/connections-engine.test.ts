import { describe, expect, it } from "vitest";
import {
  CONNECTIONS_DIFFICULTIES,
  clearConnectionSelection,
  createConnectionsState,
  isConnectionsGameWon,
  submitConnectionGroup,
  toggleConnectionItem,
} from "@/features/games/connections-engine";

const identityRng = () => 0.99;

describe("features/games/connections-engine", () => {
  it("crea tableros según dificultad (calma 8, desafio 12, experto 16 conceptos)", () => {
    expect(CONNECTIONS_DIFFICULTIES).toHaveLength(3);

    expect(createConnectionsState("calma", identityRng).items).toHaveLength(8);
    expect(createConnectionsState("desafio", identityRng).items).toHaveLength(12);
    expect(createConnectionsState("experto", identityRng).items).toHaveLength(16);
  });

  it("permite seleccionar hasta 4 conceptos, deseleccionar y limpiar", () => {
    let state = createConnectionsState("calma", identityRng);

    for (let i = 0; i < 4; i += 1) {
      state = toggleConnectionItem(state, state.items[i].id);
    }
    expect(state.selectedIds).toHaveLength(4);

    // Ignorar quinto concepto
    expect(toggleConnectionItem(state, state.items[4].id)).toBe(state);

    // Deseleccionar uno
    state = toggleConnectionItem(state, state.items[0].id);
    expect(state.selectedIds).toHaveLength(3);

    // Limpiar selección
    state = clearConnectionSelection(state);
    expect(state.selectedIds).toEqual([]);
  });

  it("detecta cuando 3 de 4 conceptos coinciden ('almost') y cuando no coinciden ('mismatch')", () => {
    let state = createConnectionsState("calma", identityRng);
    const groupA = state.groups[0];
    const groupB = state.groups[1];

    const itemsA = state.items.filter((i) => i.groupId === groupA.id);
    const itemsB = state.items.filter((i) => i.groupId === groupB.id);

    // 3 del grupo A + 1 del grupo B => almost
    for (const item of [itemsA[0], itemsA[1], itemsA[2], itemsB[0]]) {
      state = toggleConnectionItem(state, item.id);
    }
    state = submitConnectionGroup(state);
    expect(state.feedback).toBe("almost");
    expect(state.attempts).toBe(1);

    // 2 del grupo A + 2 del grupo B => mismatch
    state = clearConnectionSelection(state);
    for (const item of [itemsA[0], itemsA[1], itemsB[0], itemsB[1]]) {
      state = toggleConnectionItem(state, item.id);
    }
    state = submitConnectionGroup(state);
    expect(state.feedback).toBe("mismatch");
    expect(state.attempts).toBe(2);
  });

  it("resuelve grupos correctamente hasta ganar la partida", () => {
    let state = createConnectionsState("calma", identityRng);

    for (const group of state.groups) {
      const members = state.items.filter((i) => i.groupId === group.id);
      for (const member of members) {
        state = toggleConnectionItem(state, member.id);
      }
      state = submitConnectionGroup(state);
      expect(state.feedback).toBe("matched");
    }

    expect(state.solvedGroupIds).toHaveLength(2);
    expect(isConnectionsGameWon(state)).toBe(true);
  });
});
