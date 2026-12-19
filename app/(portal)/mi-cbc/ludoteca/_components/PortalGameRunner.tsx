"use client";

import { ConnectionsGame } from "@/features/games/components/ConnectionsGame";
import { MemoryGame } from "@/features/games/components/MemoryGame";
import { WordsGame } from "@/features/games/components/WordsGame";
import { useDemoPortal } from "@/features/portal/hooks/useDemoPortal";

type GameSlug = "memorias" | "palabras" | "conexiones";

/**
 * Compone los juegos de `features/games` con la persistencia local de
 * `features/portal` en `app/`, manteniendo desacopladas ambas features.
 */
export function PortalGameRunner({ game }: { game: GameSlug }) {
  const { recordGameCompletion } = useDemoPortal();

  if (game === "palabras") {
    return <WordsGame onSessionComplete={recordGameCompletion} />;
  }

  if (game === "conexiones") {
    return <ConnectionsGame onSessionComplete={recordGameCompletion} />;
  }

  return <MemoryGame onSessionComplete={recordGameCompletion} />;
}
