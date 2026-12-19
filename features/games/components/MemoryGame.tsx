"use client";

import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  MEMORY_DIFFICULTIES,
  createMemoryState,
  flipMemoryCard,
  getMemoryPairsForDifficulty,
  isMemoryGameWon,
  resolveMemoryMismatch,
  type MemoryDifficulty,
  type MemoryGameState,
} from "../memory-engine";
import { awardSessionPoints, type PointsEntry } from "../points";

// RNG determinista para el primer render (evita mismatch de hidratación SSR/cliente).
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

export type GameCompletionPayload = {
  sessionId: string;
  gameTitle: string;
  difficultyLabel: string;
  won: boolean;
};

export function MemoryGame({
  onSessionComplete,
}: {
  onSessionComplete?: (payload: GameCompletionPayload) => void;
} = {}) {
  const [difficulty, setDifficulty] = useState<MemoryDifficulty>("desafio");
  const [sessionNumber, setSessionNumber] = useState(1);
  const [game, setGame] = useState<MemoryGameState>(() =>
    createMemoryState(
      getMemoryPairsForDifficulty("desafio"),
      createSeededRng(42)
    )
  );
  const [ledger, setLedger] = useState<PointsEntry[]>([]);
  const [lastAwarded, setLastAwarded] = useState<number>(0);

  const pairsCount = getMemoryPairsForDifficulty(difficulty);
  const won = isMemoryGameWon(game);

  useEffect(() => {
    if (!game.isMismatch) return;
    const timer = window.setTimeout(() => {
      setGame((prev) => resolveMemoryMismatch(prev));
    }, 950);
    return () => window.clearTimeout(timer);
  }, [game.isMismatch]);

  function startNewGame(nextDifficulty: MemoryDifficulty = difficulty) {
    setDifficulty(nextDifficulty);
    setSessionNumber((n) => n + 1);
    setGame(createMemoryState(getMemoryPairsForDifficulty(nextDifficulty)));
    setLastAwarded(0);
  }

  function handleFlip(cardId: string) {
    const next = flipMemoryCard(game, cardId);
    if (next === game) return;
    setGame(next);

    if (isMemoryGameWon(next)) {
      const difficultyLabel =
        MEMORY_DIFFICULTIES.find((d) => d.id === difficulty)?.label ??
        `${pairsCount} pares`;
      const sessionId = buildSessionId("memorias", sessionNumber);
      const result = awardSessionPoints(ledger, {
        sessionId,
        label: "Memorias de nuestra costa",
        completed: true,
        won: true,
      });
      setLedger(result.ledger);
      setLastAwarded(result.awarded);
      onSessionComplete?.({
        sessionId,
        gameTitle: "Memorias de nuestra costa",
        difficultyLabel,
        won: true,
      });
    }
  }

  const matchedPairs = game.cards.filter((c) => c.matched).length / 2;
  const sessionPoints = ledger.reduce((sum, item) => sum + item.points, 0);

  const liveAnnouncement = won
    ? `¡Excelente! Completaste todos los pares en ${game.moves} intentos.${lastAwarded > 0 ? ` Sumaste ${lastAwarded} puntos.` : ""}`
    : game.lastMatchedLabel
      ? `Par encontrado: ${game.lastMatchedLabel}.`
      : "";

  const gridCols =
    pairsCount === 4
      ? "grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
      : pairsCount === 6
        ? "grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4"
        : "grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4";

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">
              Pares: {matchedPairs} / {pairsCount}
            </Badge>
            <Badge variant="neutral">Intentos: {game.moves}</Badge>
            <Badge variant="success">Puntos sesión: {sessionPoints}</Badge>
          </div>

          <div
            role="group"
            aria-label="Nivel de dificultad"
            className="flex flex-wrap gap-2"
          >
            {MEMORY_DIFFICULTIES.map((option) => (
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
          title="¡Felicitaciones, partida completada!"
          className="p-6"
        >
          <p>
            Encontraste los <strong>{pairsCount} pares</strong> en{" "}
            <strong>{game.moves} intentos</strong>.{" "}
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

      <div className={`grid ${gridCols}`}>
        {game.cards.map((card, index) => {
          const isFaceUp = card.matched || game.flippedIds.includes(card.id);
          return (
            <button
              key={card.id}
              type="button"
              disabled={card.matched || (game.isMismatch && !isFaceUp)}
              aria-pressed={isFaceUp}
              aria-label={
                card.matched
                  ? `Carta ${index + 1}: ${card.label}, emparejada`
                  : isFaceUp
                    ? `Carta ${index + 1}: ${card.label}`
                    : `Carta ${index + 1}: oculta, pulsar para descubrir`
              }
              onClick={() => handleFlip(card.id)}
              className={[
                "flex min-h-28 flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition-colors sm:min-h-34",
                card.matched
                  ? "border-success-border bg-success-bg text-success-ink"
                  : isFaceUp
                    ? "border-brand bg-surface-card text-ink"
                    : "border-brand-border bg-brand text-white hover:bg-brand-hover",
              ].join(" ")}
            >
              {isFaceUp ? (
                <>
                  <span className="text-3xl sm:text-4xl" aria-hidden="true">
                    {card.symbol}
                  </span>
                  <span className="mt-2 text-xs font-semibold leading-tight sm:text-sm">
                    {card.label}
                  </span>
                </>
              ) : (
                <span className="font-heading text-lg font-bold tracking-wide text-white/90">
                  CBC
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
