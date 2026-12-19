"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { awardSessionPoints, type PointsEntry } from "../points";
import {
  ROUTE_DIFFICULTIES,
  clearRouteSelection,
  createRouteState,
  isRouteGameWon,
  removeLastRouteStop,
  submitRoutePlan,
  toggleRouteStop,
  type RouteDifficulty,
  type RouteGameState,
} from "../route-engine";

function createSeededRng(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function buildSessionId(prefix: string, sessionNumber: number): string {
  return `${prefix}-${Date.now()}-${sessionNumber}`;
}

export function RouteGame({
  onSessionComplete,
}: {
  onSessionComplete?: (payload: {
    sessionId: string;
    gameTitle: string;
    difficultyLabel: string;
    won: boolean;
  }) => void;
} = {}) {
  const [difficulty, setDifficulty] = useState<RouteDifficulty>("desafio");
  const [sessionNumber, setSessionNumber] = useState(1);
  const [game, setGame] = useState<RouteGameState>(() =>
    createRouteState("desafio", createSeededRng(309))
  );
  const [ledger, setLedger] = useState<PointsEntry[]>([]);
  const [lastAwarded, setLastAwarded] = useState<number>(0);

  const won = isRouteGameWon(game);
  const sessionPoints = ledger.reduce((sum, item) => sum + item.points, 0);

  function startNewGame(nextDifficulty: RouteDifficulty = difficulty) {
    setDifficulty(nextDifficulty);
    setSessionNumber((n) => n + 1);
    setGame(createRouteState(nextDifficulty));
    setLastAwarded(0);
  }

  function handleSubmit() {
    const next = submitRoutePlan(game);
    if (next === game) return;
    setGame(next);

    if (isRouteGameWon(next)) {
      const difficultyLabel =
        ROUTE_DIFFICULTIES.find((d) => d.id === difficulty)?.label ??
        difficulty;
      const sessionId = buildSessionId("ruta", sessionNumber);
      const result = awardSessionPoints(ledger, {
        sessionId,
        label: "Mi ruta por la ciudad",
        completed: true,
        won: true,
      });
      setLedger(result.ledger);
      setLastAwarded(result.awarded);
      onSessionComplete?.({
        sessionId,
        gameTitle: "Mi ruta por la ciudad",
        difficultyLabel,
        won: true,
      });
    }
  }

  const chosenStops = game.selectedIds
    .map((id) => game.stops.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const liveAnnouncement = won
    ? `¡Excelente! Planificaste la ruta en ${game.attempts} intentos.${lastAwarded > 0 ? ` Sumaste ${lastAwarded} puntos.` : ""}`
    : game.feedbackMessage ?? "";

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">
              Paradas elegidas: {game.selectedIds.length} / {game.stops.length}
            </Badge>
            <Badge variant="neutral">Intentos: {game.attempts}</Badge>
            <Badge variant="success">Puntos sesión: {sessionPoints}</Badge>
          </div>

          <div
            role="group"
            aria-label="Nivel de dificultad"
            className="flex flex-wrap gap-2"
          >
            {ROUTE_DIFFICULTIES.map((option) => (
              <Button
                key={option.id}
                variant={difficulty === option.id ? "primary" : "secondary"}
                size="md"
                aria-pressed={difficulty === option.id}
                onClick={() => startNewGame(option.id)}
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      <div aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </div>

      {won && (
        <Alert
          variant="success"
          title="¡Recorrido planificado con éxito!"
          className="p-6"
        >
          <p>
            Completaste <strong>{game.title}</strong> en{" "}
            <strong>{game.attempts} intentos</strong>.{" "}
            {lastAwarded > 0 && (
              <>
                Obtuviste <strong>+{lastAwarded} puntos</strong> (5 por
                completar + 5 por ganar, sin duplicación por sesión).
              </>
            )}
          </p>
          <div className="mt-4">
            <Button onClick={() => startNewGame(difficulty)}>
              Jugar otra partida
            </Button>
          </div>
        </Alert>
      )}

      {!won && game.feedback === "incorrect" && game.feedbackMessage && (
        <Alert variant="warning">{game.feedbackMessage}</Alert>
      )}

      <Card className="space-y-6 p-6">
        <div className="border-b border-border pb-4">
          <h2 className="text-xl font-bold text-ink">{game.title}</h2>
          <p className="mt-1 text-base text-ink-muted">{game.startingPoint}</p>
        </div>

        {/* Tu recorrido actual */}
        <div>
          <p className="text-sm font-semibold text-ink-muted">
            Tu recorrido en orden ({chosenStops.length} de {game.stops.length})
          </p>
          {chosenStops.length === 0 ? (
            <p className="mt-2 rounded-xl border border-dashed border-border-strong bg-surface p-4 text-sm text-ink-muted">
              Selecciona las paradas de abajo en el orden más lógico para armar
              tu recorrido.
            </p>
          ) : (
            <ol className="mt-3 list-none space-y-2">
              {chosenStops.map((stop, index) => (
                <li
                  key={stop.id}
                  className="flex items-center gap-3 rounded-xl border border-brand-border bg-brand-soft px-4 py-3 text-base font-semibold text-brand-strong"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span>{stop.name}</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* Paradas disponibles */}
        <div>
          <p className="mb-3 text-sm font-semibold text-ink-muted">
            Paradas disponibles (toca para agregar o quitar)
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {game.stops.map((stop) => {
              const position = game.selectedIds.indexOf(stop.id);
              const selected = position !== -1;
              return (
                <button
                  key={stop.id}
                  type="button"
                  disabled={won}
                  aria-pressed={selected}
                  onClick={() =>
                    setGame((prev) => toggleRouteStop(prev, stop.id))
                  }
                  className={[
                    "flex flex-col items-start rounded-xl border-2 p-4 text-left transition-colors",
                    selected
                      ? "border-brand bg-brand-soft text-brand-strong"
                      : "border-border-strong bg-surface-card text-ink hover:border-brand hover:bg-surface",
                  ].join(" ")}
                >
                  <span className="flex w-full items-center justify-between gap-2">
                    <span className="font-heading text-base font-bold">
                      {stop.name}
                    </span>
                    {selected && (
                      <Badge variant="brand">Paso {position + 1}</Badge>
                    )}
                  </span>
                  <span className="mt-1.5 text-sm leading-6 text-ink-muted">
                    {stop.clue}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {!won && (
          <div className="flex flex-wrap gap-3 border-t border-border pt-5">
            <Button
              variant="primary"
              size="lg"
              disabled={game.selectedIds.length !== game.stops.length}
              onClick={handleSubmit}
            >
              Comprobar recorrido ({game.selectedIds.length} /{" "}
              {game.stops.length})
            </Button>
            <Button
              variant="secondary"
              size="md"
              disabled={game.selectedIds.length === 0}
              onClick={() => setGame((prev) => removeLastRouteStop(prev))}
            >
              Quitar última
            </Button>
            <Button
              variant="secondary"
              size="md"
              disabled={game.selectedIds.length === 0}
              onClick={() => setGame((prev) => clearRouteSelection(prev))}
            >
              Limpiar
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
