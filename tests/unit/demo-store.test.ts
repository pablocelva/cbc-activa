import { describe, expect, it } from "vitest";
import {
  createDefaultDemoState,
  parseDemoState,
  recordDemoGameCompletion,
  saveDemoLifeProjectNotes,
} from "@/features/portal/demo-store";

describe("features/portal/demo-store", () => {
  it("crea el estado inicial con historial, actividades y notas de ejemplo", () => {
    const state = createDefaultDemoState();
    expect(state.ledger.length).toBeGreaterThan(0);
    expect(state.recentActivities.length).toBeGreaterThan(0);
    expect(state.lifeProjectNotes.historia).toBeTruthy();
  });

  it("registra una partida completada sumando puntos y actividad de forma idempotente", () => {
    const initial = createDefaultDemoState();
    const initialLedgerCount = initial.ledger.length;
    const initialActivitiesCount = initial.recentActivities.length;

    const first = recordDemoGameCompletion(initial, {
      sessionId: "palabras-test-1",
      gameTitle: "Palabras del norte",
      difficultyLabel: "Desafío (4 palabras)",
      won: true,
      dateLabel: "Hoy",
    });

    expect(first.awarded).toBe(10);
    expect(first.state.ledger).toHaveLength(initialLedgerCount + 1);
    expect(first.state.recentActivities).toHaveLength(
      initialActivitiesCount + 1
    );
    expect(first.state.recentActivities[0]?.title).toBe("Palabras del norte");

    // Reintentar la misma sessionId no duplica ni puntos ni actividad
    const duplicate = recordDemoGameCompletion(first.state, {
      sessionId: "palabras-test-1",
      gameTitle: "Palabras del norte",
      difficultyLabel: "Desafío (4 palabras)",
      won: true,
      dateLabel: "Hoy",
    });

    expect(duplicate.awarded).toBe(0);
    expect(duplicate.state.ledger).toHaveLength(initialLedgerCount + 1);
    expect(duplicate.state.recentActivities).toHaveLength(
      initialActivitiesCount + 1
    );
  });

  it("guarda notas actualizadas de Mi Proyecto de Vida sin perder el resto del estado", () => {
    const initial = createDefaultDemoState();
    const updated = saveDemoLifeProjectNotes(initial, {
      historia: "Nuevo recuerdo de Antofagasta",
      suenos: "Aprender guitarra",
    });

    expect(updated.lifeProjectNotes.historia).toBe(
      "Nuevo recuerdo de Antofagasta"
    );
    expect(updated.lifeProjectNotes.suenos).toBe("Aprender guitarra");
    expect(updated.ledger).toEqual(initial.ledger);
  });

  it("parsea JSON guardado y cae a estado por defecto ante datos corruptos o vacíos", () => {
    const defaults = createDefaultDemoState();

    expect(parseDemoState(null)).toEqual(defaults);
    expect(parseDemoState("esto-no-es-json")).toEqual(defaults);
    expect(parseDemoState(JSON.stringify({ invalid: true }))).toEqual(defaults);

    const modified = saveDemoLifeProjectNotes(defaults, {
      historia: "Persistido en localStorage",
    });
    const parsed = parseDemoState(JSON.stringify(modified));
    expect(parsed.lifeProjectNotes.historia).toBe("Persistido en localStorage");
  });
});
