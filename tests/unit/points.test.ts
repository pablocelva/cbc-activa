import { describe, expect, it } from "vitest";
import {
  POINTS_PER_COMPLETION,
  POINTS_PER_WIN_BONUS,
  RECOGNITION_THRESHOLD,
  awardSessionPoints,
  calculateSessionPoints,
  getProgressToThreshold,
  getTotalPoints,
  type PointsEntry,
} from "@/features/games/points";

describe("features/games/points", () => {
  it("calcula 5 pts por completar y +5 pts por ganar", () => {
    expect(POINTS_PER_COMPLETION).toBe(5);
    expect(POINTS_PER_WIN_BONUS).toBe(5);
    expect(RECOGNITION_THRESHOLD).toBe(100);

    expect(calculateSessionPoints({ completed: false, won: false })).toBe(0);
    expect(calculateSessionPoints({ completed: true, won: false })).toBe(5);
    expect(calculateSessionPoints({ completed: true, won: true })).toBe(10);
    expect(calculateSessionPoints({ completed: false, won: true })).toBe(0);
  });

  it("otorga puntos de forma idempotente (no duplica la misma sessionId)", () => {
    let ledger: PointsEntry[] = [];

    const first = awardSessionPoints(ledger, {
      sessionId: "sess-1",
      label: "Memorias de nuestra costa",
      completed: true,
      won: true,
    });
    expect(first.awarded).toBe(10);
    expect(first.duplicated).toBe(false);
    ledger = first.ledger;

    const duplicate = awardSessionPoints(ledger, {
      sessionId: "sess-1",
      label: "Memorias de nuestra costa",
      completed: true,
      won: true,
    });
    expect(duplicate.awarded).toBe(0);
    expect(duplicate.duplicated).toBe(true);
    expect(duplicate.ledger).toHaveLength(1);
    expect(getTotalPoints(duplicate.ledger)).toBe(10);
  });

  it("no agrega registro si los puntos son 0", () => {
    const res = awardSessionPoints([], {
      sessionId: "sess-0",
      label: "Partida incompleta",
      completed: false,
      won: false,
    });
    expect(res.awarded).toBe(0);
    expect(res.ledger).toHaveLength(0);
  });

  it("calcula el progreso porcentual hacia el umbral de 100 pts (tope 100%)", () => {
    expect(getProgressToThreshold(0)).toBe(0);
    expect(getProgressToThreshold(45)).toBe(45);
    expect(getProgressToThreshold(130)).toBe(100);
  });
});
