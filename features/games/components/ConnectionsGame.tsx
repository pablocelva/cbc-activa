"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  CONNECTIONS_DIFFICULTIES,
  clearConnectionSelection,
  createConnectionsState,
  isConnectionsGameWon,
  submitConnectionGroup,
  toggleConnectionItem,
  type ConnectionsDifficulty,
  type ConnectionsGameState,
} from "../connections-engine";
import { awardSessionPoints, type PointsEntry } from "../points";

function createSeededRng(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const SOLVED_STYLES = [
  "border-personas bg-personas-soft text-personas-ink",
  "border-comunidad bg-comunidad-soft text-comunidad-ink",
  "border-empresas bg-empresas-soft text-empresas-ink",
  "border-brand bg-brand-soft text-brand-strong",
] as const;

export function ConnectionsGame({
  onSessionComplete,
}: {
  onSessionComplete?: (payload: {
    sessionId: string;
    gameTitle: string;
    difficultyLabel: string;
    won: boolean;
  }) => void;
} = {}) {
  const [difficulty, setDifficulty] =
    useState<ConnectionsDifficulty>("desafio");
  const [sessionNumber, setSessionNumber] = useState(1);
  const [game, setGame] = useState<ConnectionsGameState>(() =>
    createConnectionsState("desafio", createSeededRng(77))
  );
  const [ledger, setLedger] = useState<PointsEntry[]>([]);
  const [lastAwarded, setLastAwarded] = useState<number>(0);

  const won = isConnectionsGameWon(game);
  const sessionPoints = ledger.reduce((sum, item) => sum + item.points, 0);

  function startNewGame(nextDifficulty: ConnectionsDifficulty = difficulty) {
    setDifficulty(nextDifficulty);
    setSessionNumber((n) => n + 1);
    setGame(createConnectionsState(nextDifficulty));
    setLastAwarded(0);
  }

  function handleSubmit() {
    const next = submitConnectionGroup(game);
    if (next === game) return;
    setGame(next);

    if (isConnectionsGameWon(next)) {
      const difficultyLabel =
        CONNECTIONS_DIFFICULTIES.find((d) => d.id === difficulty)?.label ??
        difficulty;
      const sessionId = `conexiones-${Date.now()}-${sessionNumber}`;
      const result = awardSessionPoints(ledger, {
        sessionId,
        label: "Conexiones",
        completed: true,
        won: true,
      });
      setLedger(result.ledger);
      setLastAwarded(result.awarded);
      onSessionComplete?.({
        sessionId,
        gameTitle: "Conexiones",
        difficultyLabel,
        won: true,
      });
    }
  }

  const solvedGroups = game.groups.filter((g) =>
    game.solvedGroupIds.includes(g.id)
  );
  const remainingItems = game.items.filter(
    (item) => !game.solvedGroupIds.includes(item.groupId)
  );

  const liveAnnouncement = won
    ? `¡Excelente! Resolviste los ${game.groups.length} grupos en ${game.attempts} intentos.${lastAwarded > 0 ? ` Sumaste ${lastAwarded} puntos.` : ""}`
    : game.feedback === "matched" && game.lastSolvedGroupTitle
      ? `Grupo encontrado: ${game.lastSolvedGroupTitle}.`
      : game.feedback === "almost"
        ? "Muy cerca: tres de los cuatro conceptos pertenecen al mismo grupo."
        : game.feedback === "mismatch"
          ? "Estos cuatro conceptos no forman un mismo grupo. Prueba otra combinación."
          : "";

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">
              Grupos: {game.solvedGroupIds.length} / {game.groups.length}
            </Badge>
            <Badge variant="neutral">Intentos: {game.attempts}</Badge>
            <Badge variant="success">Puntos sesión: {sessionPoints}</Badge>
          </div>

          <div
            role="group"
            aria-label="Nivel de dificultad"
            className="flex flex-wrap gap-2"
          >
            {CONNECTIONS_DIFFICULTIES.map((option) => (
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
          title="¡Felicitaciones, conectaste todos los grupos!"
          className="p-6"
        >
          <p>
            Completaste los <strong>{game.groups.length} grupos</strong> en{" "}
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

      {!won && game.feedback === "almost" && (
        <Alert variant="info">
          ¡Muy cerca! <strong>3 de tus 4 conceptos</strong> pertenecen al mismo
          grupo. Cambia solo uno e intenta de nuevo.
        </Alert>
      )}

      {!won && game.feedback === "mismatch" && (
        <Alert variant="warning">
          Esta combinación mezcla grupos distintos. Observa qué tienen en común
          cuatro conceptos y prueba otra selección.
        </Alert>
      )}

      {/* Grupos ya resueltos */}
      {solvedGroups.length > 0 && (
        <ul className="list-none space-y-3">
          {solvedGroups.map((group, index) => (
            <li
              key={group.id}
              className={[
                "rounded-2xl border-2 px-5 py-4",
                SOLVED_STYLES[index % SOLVED_STYLES.length],
              ].join(" ")}
            >
              <p className="font-heading text-base font-bold">{group.title}</p>
              <p className="mt-1 text-sm">{group.words.join(", ")}</p>
            </li>
          ))}
        </ul>
      )}

      {/* Tablero de conceptos pendientes */}
      {remainingItems.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {remainingItems.map((item) => {
              const selected = game.selectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    setGame((prev) => toggleConnectionItem(prev, item.id))
                  }
                  className={[
                    "flex min-h-20 items-center justify-center rounded-xl border-2 px-3 py-3 text-center text-sm font-semibold transition-colors sm:min-h-24 sm:text-base",
                    selected
                      ? "border-brand bg-brand text-white"
                      : "border-border-strong bg-surface-card text-ink hover:border-brand hover:bg-brand-soft",
                  ].join(" ")}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="lg"
              disabled={game.selectedIds.length !== 4}
              onClick={handleSubmit}
            >
              Comprobar grupo ({game.selectedIds.length} / 4)
            </Button>
            <Button
              variant="secondary"
              size="md"
              disabled={game.selectedIds.length === 0}
              onClick={() =>
                setGame((prev) => clearConnectionSelection(prev))
              }
            >
              Limpiar selección
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
