import Link from "next/link";
import { Button, buttonStyles } from "@/components/ui/Button";

export function SeniorSearchForm({ initialQuery }: { initialQuery: string }) {
  return (
    <search className="mt-6">
      <form
        action="/personas-mayores"
        method="GET"
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label
            htmlFor="seniors-search"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Buscar por nombre o apellido
          </label>
          <input
            id="seniors-search"
            name="q"
            type="search"
            defaultValue={initialQuery}
            placeholder="Ej.: María, González"
            className="min-h-12 w-full rounded-lg border border-border-strong bg-surface-card px-3 py-3 text-base text-ink placeholder:text-ink-muted"
          />
        </div>

        <div className="flex gap-2">
          <Button type="submit" variant="secondary" size="lg">
            Buscar
          </Button>
          {initialQuery && (
            <Link
              href="/personas-mayores"
              className={buttonStyles({ variant: "ghost", size: "lg" })}
            >
              Limpiar
            </Link>
          )}
        </div>
      </form>
    </search>
  );
}
