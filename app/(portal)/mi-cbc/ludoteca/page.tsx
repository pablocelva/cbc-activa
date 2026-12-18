import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { GAMES_CATALOG } from "@/features/games/catalog";

export const metadata: Metadata = { title: "Ludoteca digital" };

export default function LudotecaPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-ink">Ludoteca digital</h1>
        <p className="mt-2 max-w-3xl text-base text-ink-muted">
          Los siete juegos diseñados para disfrutar, estimular la mente y jugar
          sin apuro. En esta etapa de prototipo ya puedes probar{" "}
          <strong>Memorias de nuestra costa</strong>.
        </p>
      </header>

      <Alert variant="info">
        El rendimiento en los juegos{" "}
        <strong>no constituye un diagnóstico</strong> ni permite determinar por
        sí solo deterioro cognitivo. Los resultados están estrictamente
        separados de los instrumentos profesionales.
      </Alert>

      <ul className="grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GAMES_CATALOG.map((game) => (
          <li key={game.id}>
            <Card className="flex h-full flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-3xl" aria-hidden="true">
                    {game.symbol}
                  </span>
                  <Badge variant={game.available ? "success" : "neutral"}>
                    {game.available ? "Demo jugable" : "En preparación"}
                  </Badge>
                </div>
                <h2 className="mt-3 text-lg font-semibold text-ink">
                  {game.title}
                </h2>
                <p className="mt-1 text-xs font-semibold text-brand">
                  {game.focus}
                </p>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {game.description}
                </p>
              </div>

              {game.available && game.href && (
                <Link
                  href={game.href}
                  className={buttonStyles({
                    variant: "primary",
                    size: "md",
                    fullWidth: true,
                    className: "mt-4",
                  })}
                >
                  Jugar demo
                </Link>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
