"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { awardSessionPoints, type PointsEntry } from "../points";
import {
  WORDS_DIFFICULTIES,
  clearSelectedLetters,
  createWordsState,
  isWordsGameWon,
  removeLastLetter,
  revealWordHint,
  selectLetterTile,
  submitWordAttempt,
  type WordsDifficulty,
  type WordsGameState,
} from "../words-engine";

function createSeededRng(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

export function WordsGame({
  onSessionComplete,
}: {
  onSessionComplete?: (payload: {
    sessionId: string;
    gameTitle: string;
    difficultyLabel: string;
    won: boolean;
  }) => void;
} = {}) {
  const [difficulty, setDifficulty] = useState<WordsDifficulty>("desafio");
  const [sessionNumber, setSessionNumber] = useState(1);
  const [game, setGame] = useState<WordsGameState>(() =>
    createWordsState("desafio", createSeededRng(108))
  );
  const [ledger, setLedger] = useState<PointsEntry[]>([]);
  const [lastAwarded, setLastAwarded] = useState<number>(0);

  const won = isWordsGameWon(game);
  const currentRound = game.rounds[game.currentRoundIndex];
  const sessionPoints = ledger.reduce((sum, item) => sum + item.points, 0);

  function startNewGame(nextDifficulty: WordsDifficulty = difficulty) {
    setDifficulty(nextDifficulty);
    setSessionNumber((n) => n + 1);
    setGame(createWordsState(nextDifficulty));
    setLastAwarded(0);
  }

  function handleSubmit() {
    const next = submitWordAttempt(game);
    if (next === game) return;
    setGame(next);

    if (isWordsGameWon(next)) {
      const difficultyLabel =
        WORDS_DIFFICULTIES.find((d) => d.id === difficulty)?.label ?? difficulty;
      const sessionId = `palabras-${Date.now()}-${sessionNumber}`;
      const result = awardSessionPoints(ledger, {
        sessionId,
        label: "Palabras del norte",
        completed: true,
        won: true,
      });
      setLedger(result.ledger);
      setLastAwarded(result.awarded);
      onSessionComplete?.({
        sessionId,
        gameTitle: "Palabras del norte",
        difficultyLabel,
        won: true,
      });
    }
  }

  const formedLetters = game.selectedTileIds.map(
    (id) => game.tiles.find((t) => t.id === id)?.letter ?? ""
  );
  const isReadyToSubmit =
    !won &&
    Boolean(currentRound) &&
    game.selectedTileIds.length === currentRound.answer.length;

  const liveAnnouncement = won
    ? `¡Excelente! Completaste las ${game.rounds.length} palabras.${lastAwarded > 0 ? ` Sumaste ${lastAwarded} puntos.` : ""}`
    : game.feedback === "correct" && game.lastSolvedWord
      ? `¡Correcto! Formaste ${game.lastSolvedWord}.`
      : game.feedback === "incorrect"
        ? "Esa combinación aún no coincide. Puedes borrar letras o pedir una pista."
        : "";

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">
              Palabra: {Math.min(game.completedRounds + 1, game.rounds.length)}{" "}
              / {game.rounds.length}
            </Badge>
            <Badge variant="neutral">Intentos: {game.attempts}</Badge>
            <Badge variant="success">Puntos sesión: {sessionPoints}</Badge>
          </div>

          <div
            role="group"
            aria-label="Nivel de dificultad"
            className="flex flex-wrap gap-2"
          >
            {WORDS_DIFFICULTIES.map((option) => (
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

      {won ? (
        <Alert
          variant="success"
          title="¡Felicitaciones, completaste todas las palabras!"
          className="p-6"
        >
          <p>
            Resolviste las <strong>{game.rounds.length} palabras</strong> del
            nivel seleccionado en <strong>{game.attempts} intentos</strong>.{" "}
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
      ) : (
        currentRound && (
          <Card className="space-y-6 p-6 sm:p-8">
            <div className="space-y-2 border-b border-border pb-5">
              <p className="text-sm font-semibold text-brand">
                Tema: {currentRound.category}
              </p>
              <p className="text-lg font-medium leading-7 text-ink">
                {currentRound.clue}
              </p>
            </div>

            {game.feedback === "correct" && game.lastSolvedWord && (
              <Alert variant="success">
                ¡Muy bien! Palabra anterior resuelta:{" "}
                <strong>{game.lastSolvedWord}</strong>.
              </Alert>
            )}

            {game.feedback === "incorrect" && (
              <Alert variant="warning">
                Esa combinación aún no coincide. Prueba borrar una letra o usar
                el botón <strong>Pista</strong>.
              </Alert>
            )}

            {/* Casillas de la palabra en construcción */}
            <div>
              <p className="mb-3 text-sm font-semibold text-ink-muted">
                Tu palabra ({formedLetters.length} de{" "}
                {currentRound.answer.length} letras)
              </p>
              <div
                aria-label="Palabra en construcción"
                className="flex flex-wrap gap-2"
              >
                {currentRound.answer.split("").map((_, index) => {
                  const char = formedLetters[index] ?? "";
                  return (
                    <span
                      key={index}
                      className={[
                        "inline-flex h-13 w-11 items-center justify-center rounded-xl border-2 font-heading text-xl font-bold sm:h-14 sm:w-12",
                        char
                          ? "border-brand bg-brand-soft text-brand-strong"
                          : "border-dashed border-border-strong bg-surface text-ink-muted",
                      ].join(" ")}
                    >
                      {char || "·"}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Fichas de letras seleccionables */}
            <div>
              <p className="mb-3 text-sm font-semibold text-ink-muted">
                Selecciona las letras en orden
              </p>
              <div className="flex flex-wrap gap-2.5">
                {game.tiles.map((tile) => {
                  const used = game.selectedTileIds.includes(tile.id);
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      disabled={used}
                      aria-label={
                        used
                          ? `Letra ${tile.letter}, ya seleccionada`
                          : `Elegir letra ${tile.letter}`
                      }
                      onClick={() =>
                        setGame((prev) => selectLetterTile(prev, tile.id))
                      }
                      className={[
                        "inline-flex h-13 min-w-12 items-center justify-center rounded-xl border-2 px-3 font-heading text-xl font-bold transition-colors sm:h-14 sm:min-w-13",
                        used
                          ? "cursor-not-allowed border-border bg-surface-muted text-ink-muted/50"
                          : "border-border-strong bg-surface-card text-ink hover:border-brand hover:bg-brand-soft",
                      ].join(" ")}
                    >
                      {tile.letter}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Controles */}
            <div className="flex flex-wrap gap-3 border-t border-border pt-5">
              <Button
                variant="primary"
                size="lg"
                disabled={!isReadyToSubmit}
                onClick={handleSubmit}
              >
                Comprobar palabra
              </Button>
              <Button
                variant="secondary"
                size="md"
                disabled={game.selectedTileIds.length === 0}
                onClick={() => setGame((prev) => removeLastLetter(prev))}
              >
                Borrar última
              </Button>
              <Button
                variant="secondary"
                size="md"
                disabled={game.selectedTileIds.length === 0}
                onClick={() => setGame((prev) => clearSelectedLetters(prev))}
              >
                Limpiar
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => setGame((prev) => revealWordHint(prev))}
              >
                Pedir pista ({game.hintsUsed})
              </Button>
            </div>
          </Card>
        )
      )}
    </div>
  );
}
