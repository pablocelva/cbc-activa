"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { awardSessionPoints, type PointsEntry } from "../points";
import {
  STORIES_DIFFICULTIES,
  applyStoryHint,
  checkStoryOrder,
  createStoriesState,
  isStoriesGameWon,
  moveStoryStep,
  type StoriesDifficulty,
  type StoriesGameState,
} from "../stories-engine";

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

export function StoriesGame({
  onSessionComplete,
}: {
  onSessionComplete?: (payload: {
    sessionId: string;
    gameTitle: string;
    difficultyLabel: string;
    won: boolean;
  }) => void;
} = {}) {
  const [difficulty, setDifficulty] = useState<StoriesDifficulty>("desafio");
  const [sessionNumber, setSessionNumber] = useState(1);
  const [game, setGame] = useState<StoriesGameState>(() =>
    createStoriesState("desafio", createSeededRng(215))
  );
  const [ledger, setLedger] = useState<PointsEntry[]>([]);
  const [lastAwarded, setLastAwarded] = useState<number>(0);

  const won = isStoriesGameWon(game);
  const sessionPoints = ledger.reduce((sum, item) => sum + item.points, 0);

  function startNewGame(nextDifficulty: StoriesDifficulty = difficulty) {
    setDifficulty(nextDifficulty);
    setSessionNumber((n) => n + 1);
    setGame(createStoriesState(nextDifficulty));
    setLastAwarded(0);
  }

  function handleCheck() {
    const next = checkStoryOrder(game);
    if (next === game) return;
    setGame(next);

    if (isStoriesGameWon(next)) {
      const difficultyLabel =
        STORIES_DIFFICULTIES.find((d) => d.id === difficulty)?.label ??
        difficulty;
      const sessionId = buildSessionId("historias", sessionNumber);
      const result = awardSessionPoints(ledger, {
        sessionId,
        label: "Historias desordenadas",
        completed: true,
        won: true,
      });
      setLedger(result.ledger);
      setLastAwarded(result.awarded);
      onSessionComplete?.({
        sessionId,
        gameTitle: "Historias desordenadas",
        difficultyLabel,
        won: true,
      });
    }
  }

  const liveAnnouncement = won
    ? `¡Excelente! Ordenaste la historia en ${game.attempts} intentos.${lastAwarded > 0 ? ` Sumaste ${lastAwarded} puntos.` : ""}`
    : game.feedback === "partial"
      ? `${game.correctPositions} de ${game.steps.length} pasos están en su posición correcta.`
      : "";

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">{game.steps.length} pasos</Badge>
            <Badge variant="neutral">Intentos: {game.attempts}</Badge>
            <Badge variant="success">Puntos sesión: {sessionPoints}</Badge>
          </div>

          <div
            role="group"
            aria-label="Nivel de dificultad"
            className="flex flex-wrap gap-2"
          >
            {STORIES_DIFFICULTIES.map((option) => (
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
          title="¡Historia ordenada correctamente!"
          className="p-6"
        >
          <p>
            Ordenaste <strong>{game.title}</strong> en{" "}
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

      {!won && game.feedback === "partial" && (
        <Alert variant="info">
          Tienes <strong>{game.correctPositions}</strong> de{" "}
          <strong>{game.steps.length}</strong> pasos en su lugar exacto. Ajusta
          el orden con los botones <strong>Subir</strong> o{" "}
          <strong>Bajar</strong>.
        </Alert>
      )}

      <Card className="space-y-5 p-6">
        <div className="border-b border-border pb-4">
          <h2 className="text-xl font-bold text-ink">{game.title}</h2>
          <p className="mt-1 text-base text-ink-muted">{game.intro}</p>
        </div>

        <ol className="list-none space-y-3">
          {game.steps.map((step, index) => {
            const isCorrectWhenWon = won && step.correctOrder === index + 1;
            return (
              <li
                key={step.id}
                className={[
                  "flex flex-col gap-3 rounded-xl border-2 p-4 sm:flex-row sm:items-center sm:justify-between",
                  isCorrectWhenWon
                    ? "border-success-border bg-success-bg"
                    : "border-border bg-surface",
                ].join(" ")}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="text-base leading-6 text-ink">{step.text}</p>
                </div>

                {!won && (
                  <div className="flex shrink-0 gap-2">
                    <Button
                      variant="secondary"
                      size="md"
                      disabled={index === 0}
                      aria-label={`Subir paso ${index + 1}`}
                      onClick={() =>
                        setGame((prev) => moveStoryStep(prev, index, "up"))
                      }
                    >
                      Subir
                    </Button>
                    <Button
                      variant="secondary"
                      size="md"
                      disabled={index === game.steps.length - 1}
                      aria-label={`Bajar paso ${index + 1}`}
                      onClick={() =>
                        setGame((prev) => moveStoryStep(prev, index, "down"))
                      }
                    >
                      Bajar
                    </Button>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {!won && (
          <div className="flex flex-wrap gap-3 border-t border-border pt-5">
            <Button variant="primary" size="lg" onClick={handleCheck}>
              Comprobar orden
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => setGame((prev) => applyStoryHint(prev))}
            >
              Ordenar un paso ({game.hintsUsed})
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
