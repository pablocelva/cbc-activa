import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  IconBook,
  IconCompass,
  IconGrid,
  IconPuzzle,
  IconTrend,
  IconWaves,
} from "@/components/ui/Icons";
import { GAMES_CATALOG } from "@/features/games/catalog";

export const metadata: Metadata = { title: "Ludoteca digital" };

function renderGameIcon(gameId: string) {
  switch (gameId) {
    case "memorias-de-nuestra-costa":
      return <IconWaves className="h-5 w-5" />;
    case "palabras-del-norte":
      return <IconBook className="h-5 w-5" />;
    case "conexiones":
      return <IconGrid className="h-5 w-5" />;
    case "historias-desordenadas":
      return <IconTrend className="h-5 w-5" />;
    case "mi-ruta-por-la-ciudad":
      return <IconCompass className="h-5 w-5" />;
    default:
      return <IconPuzzle className="h-5 w-5" />;
  }
}

export default function LudotecaPage() {
  const playableGames = GAMES_CATALOG.filter((game) => game.available);
  const upcomingGames = GAMES_CATALOG.filter((game) => !game.available);

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">Ludoteca digital</h1>
        <p className="mt-2 text-base leading-7 text-ink-muted">
          Siete juegos diseñados para disfrutar, estimular la mente y jugar sin
          apuro. Ya puedes probar cinco dinámicas jugables con niveles de
          dificultad ajustables.
        </p>
      </header>

      <Alert variant="info">
        El rendimiento en los juegos{" "}
        <strong>no constituye un diagnóstico</strong> ni permite determinar por
        sí solo deterioro cognitivo. Los resultados están estrictamente
        separados de los instrumentos profesionales.
      </Alert>

      {/* Juegos jugables destacados */}
      <section>
        <h2 className="text-2xl font-bold text-ink">
          Disponibles para jugar ({playableGames.length})
        </h2>
        <div className="mt-5 grid gap-5 @xl:grid-cols-2 @4xl:grid-cols-3">
          {playableGames.map((game) => (
            <Card
              key={game.id}
              className="flex flex-col justify-between border-l-4 border-l-brand p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    {renderGameIcon(game.id)}
                  </span>
                  <Badge variant="success">3 niveles</Badge>
                </div>

                <h3 className="mt-4 text-xl font-bold text-ink">
                  {game.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-brand">
                  {game.focus}
                </p>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {game.description}
                </p>
              </div>

              {game.href && (
                <Link
                  href={game.href}
                  className={buttonStyles({
                    variant: "primary",
                    size: "md",
                    fullWidth: true,
                    className: "mt-6",
                  })}
                >
                  Jugar demo
                </Link>
              )}
            </Card>
          ))}
        </div>
      </section>

      {/* Próximos juegos en directorio limpio */}
      {upcomingGames.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-ink">En preparación</h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Dinámicas en diseño para las siguientes actualizaciones de la
            ludoteca.
          </p>

          <ul className="mt-5 list-none divide-y divide-border border-y border-border bg-surface-card px-5">
            {upcomingGames.map((game) => (
              <li
                key={game.id}
                className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-ink-muted">
                    <IconPuzzle className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink">
                      {game.title}
                    </h3>
                    <p className="text-xs font-semibold text-brand">
                      {game.focus}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-ink-muted">
                      {game.description}
                    </p>
                  </div>
                </div>
                <Badge variant="neutral" className="w-fit shrink-0">
                  En preparación
                </Badge>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
