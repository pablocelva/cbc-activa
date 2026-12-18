"use client";

import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  createMemoryState,
  flipMemoryCard,
  isMemoryGameWon,
  resolveMemoryMismatch,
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

export function MemoryGame() {
  const [pairsCount, setPairsCount] = useState<4 | 6>(4);
  const [sessionNumber, setSessionNumber] = useState(1);
  const [game, setGame] = useState<MemoryGameState>(() =>
    createMemoryState(4, createSeededRng(42))
  );
  const [ledger, setLedger] = useState<PointsEntry[]>([]);
  const [lastAwarded, setLastAwarded] = useState<number>(0);

  const won = isMemoryGameWon(game);

  useEffect(() => {
    if (!game.isMismatch) return;
    const timer = window.setTimeout(() => {
      setGame((prev) => resolveMemoryMismatch(prev));
    }, 950);
    return () => window.clearTimeout(timer);
  }, [game.isMismatch]);

  function startNewGame(nextPairs: 4 | 6 = pairsCount) {
    setPairsCount(nextPairs);
    setSessionNumber((n) => n + 1);
    setGame(createMemoryState(nextPairs));
    setLastAwarded(0);
  }

  function handleFlip(cardId: string) {
    const next = flipMemoryCard(game, cardId);
    if (next === game) return;
    setGame(next);

    if (isMemoryGameWon(next)) {
      const result = awardSessionPoints(ledger, {
        sessionId: `memorias-demo-${sessionNumber}`,
        label: "Memorias de nuestra costa",
        completed: true,
        won: true,
      });
      setLedger(result.ledger);
      setLastAwarded(result.awarded);
    }
  }

  const matchedPairs = game.cards.filter((c) => c.matched).length / 2;
  const sessionPoints = ledger.reduce((sum, item) => sum + item.points, 0);

  const liveAnnouncement = won
    ? `¡Excelente! Completaste todos los pares en ${game.moves} intentos.${lastAwarded > 0 ? ` Sumaste ${lastAwarded} puntos.` : ""}`
    : game.lastMatchedLabel
      ? `Par encontrado: ${game.lastMatchedLabel}.`
      : "";

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">
              Pares: {matchedPairs} / {pairsCount}
            </Badge>
            <Badge variant="neutral">Intentos: {game.moves}</Badge>
            <Badge variant="success">Puntos sesión: {sessionPoints}</Badge>
          </div>

          <div
            role="group"
            aria-label="Dificultad del juego"
            className="flex flex-wrap gap-2"
          >
            <Button
              variant={pairsCount === 4 ? "primary" : "secondary"}
              size="md"
              aria-pressed={pairsCount === 4}
              onClick={() => startNewGame(4)}
            >
              Suave (4 pares)
            </Button>
            <Button
              variant={pairsCount === 6 ? "primary" : "secondary"}
              size="md"
              aria-pressed={pairsCount === 6}
              onClick={() => startNewGame(6)}
            >
              Estándar (6 pares)
            </Button>
          </div>
        </div>
      </Card>

      <div aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </div>

      {won && (
        <Alert variant="success" title="¡Felicitaciones, partida completada!" className="p-6">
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
            <Button onClick={() => startNewGame(pairsCount)}>
              Jugar otra partida
            </Button>
          </div>
        </Alert>
      )}

      <div
        className={
          pairsCount === 4
            ? "grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
            : "grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4"
        }
      >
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
                <span className="font-heading text-2xl font-bold" aria-hidden="true">
                  ?
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-muted">
          Tómate tu tiempo; no hay cronómetro ni penalización.
        </p>
        <Button variant="secondary" size="md" onClick={() => startNewGame(pairsCount)}>
          Reiniciar tablero
        </Button>
      </div>
    </div>
  );
}
