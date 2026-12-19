"use client";

import { ConnectionsGame } from "@/features/games/components/ConnectionsGame";
import { MemoryGame } from "@/features/games/components/MemoryGame";
import { RouteGame } from "@/features/games/components/RouteGame";
import { StoriesGame } from "@/features/games/components/StoriesGame";
import { WordsGame } from "@/features/games/components/WordsGame";
import { useDemoPortal } from "@/features/portal/hooks/useDemoPortal";

type GameSlug = "memorias" | "palabras" | "conexiones" | "historias" | "ruta";

/**
 * Compone los juegos de `features/games` con la persistencia local de
 * `features/portal` en `app/`, manteniendo desacopladas ambas features.
 */
export function PortalGameRunner({ game }: { game: GameSlug }) {
  const { recordGameCompletion } = useDemoPortal();

  switch (game) {
    case "palabras":
      return <WordsGame onSessionComplete={recordGameCompletion} />;
    case "conexiones":
      return <ConnectionsGame onSessionComplete={recordGameCompletion} />;
    case "historias":
      return <StoriesGame onSessionComplete={recordGameCompletion} />;
    case "ruta":
      return <RouteGame onSessionComplete={recordGameCompletion} />;
    default:
      return <MemoryGame onSessionComplete={recordGameCompletion} />;
  }
}
