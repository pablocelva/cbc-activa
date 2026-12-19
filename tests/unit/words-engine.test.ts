import { describe, expect, it } from "vitest";
import {
  WORDS_DIFFICULTIES,
  createWordsState,
  isWordsGameWon,
  removeLastLetter,
  revealWordHint,
  selectLetterTile,
  submitWordAttempt,
} from "@/features/games/words-engine";

const identityRng = () => 0.99;

describe("features/games/words-engine", () => {
  it("ofrece 3 niveles de dificultad con distinta cantidad de rondas", () => {
    expect(WORDS_DIFFICULTIES).toHaveLength(3);

    const calma = createWordsState("calma", identityRng);
    const desafio = createWordsState("desafio", identityRng);
    const experto = createWordsState("experto", identityRng);

    expect(calma.rounds).toHaveLength(3);
    expect(desafio.rounds).toHaveLength(4);
    expect(experto.rounds).toHaveLength(5);
    expect(isWordsGameWon(calma)).toBe(false);
  });

  it("permite seleccionar fichas de letras, deshacer la última y no repetir una ficha", () => {
    let state = createWordsState("calma", identityRng);
    const firstTile = state.tiles[0];
    const secondTile = state.tiles[1];

    state = selectLetterTile(state, firstTile.id);
    expect(state.selectedTileIds).toEqual([firstTile.id]);

    // Ignorar repetir la misma ficha
    expect(selectLetterTile(state, firstTile.id)).toBe(state);

    state = selectLetterTile(state, secondTile.id);
    expect(state.selectedTileIds).toEqual([firstTile.id, secondTile.id]);

    state = removeLastLetter(state);
    expect(state.selectedTileIds).toEqual([firstTile.id]);
  });

  it("entrega una pista revelando la siguiente letra correcta sin bloquear el juego", () => {
    let state = createWordsState("calma", identityRng);
    const currentWord = state.rounds[state.currentRoundIndex].answer;

    state = revealWordHint(state);
    expect(state.selectedTileIds).toHaveLength(1);
    const selectedTile = state.tiles.find(
      (t) => t.id === state.selectedTileIds[0]
    );
    expect(selectedTile?.letter).toBe(currentWord[0]);
    expect(state.hintsUsed).toBe(1);
  });

  it("informa intento incorrecto y avanza de ronda al acertar hasta ganar", () => {
    let state = createWordsState("calma", identityRng);

    // Intento incompleto se ignora
    expect(submitWordAttempt(state)).toBe(state);

    // Armar palabra incorrecta (en orden inverso si difiere de la respuesta)
    const firstAnswer = state.rounds[0].answer;
    const reversedTiles = [...state.tiles].reverse();
    const reversedWord = reversedTiles.map((t) => t.letter).join("");
    if (reversedWord !== firstAnswer) {
      let wrongState = state;
      for (const tile of reversedTiles) {
        wrongState = selectLetterTile(wrongState, tile.id);
      }
      wrongState = submitWordAttempt(wrongState);
      expect(wrongState.feedback).toBe("incorrect");
      expect(wrongState.attempts).toBe(1);
    }

    // Completar todas las rondas usando pistas para asegurar victoria determinista
    while (!isWordsGameWon(state)) {
      const targetLen = state.rounds[state.currentRoundIndex].answer.length;
      while (state.selectedTileIds.length < targetLen) {
        state = revealWordHint(state);
      }
      state = submitWordAttempt(state);
    }

    expect(isWordsGameWon(state)).toBe(true);
    expect(state.completedRounds).toBe(state.rounds.length);
  });
});
