"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  ACTIVITIES_CATALOG,
  ACTIVITY_CATEGORIES,
  filterActivitiesByCategory,
} from "@/lib/activities-catalog";

export function ActivityCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const visibleActivities = filterActivitiesByCategory(selectedCategory);

  return (
    <section id="catalogo" className="mt-16 scroll-mt-6">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-bold text-ink">
          Catálogo de 24 actividades
        </h2>
        <p className="mt-2 text-base text-ink-muted">
          Explora las experiencias organizadas por área. En tu plan individual
          seleccionamos aquellas que mejor respondan a tus intereses y metas.
        </p>
      </div>

      <div
        role="group"
        aria-label="Filtrar actividades por área"
        className="mt-6 flex flex-wrap gap-2"
      >
        <button
          type="button"
          aria-pressed={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
          className={
            selectedCategory === "all"
              ? "min-h-11 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white"
              : "min-h-11 rounded-full border border-border-strong bg-surface-card px-4 py-2 text-sm font-medium text-ink hover:bg-surface-muted"
          }
        >
          Todas ({ACTIVITIES_CATALOG.length})
        </button>

        {ACTIVITY_CATEGORIES.map((category) => {
          const active = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(category.id)}
              className={
                active
                  ? "min-h-11 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white"
                  : "min-h-11 rounded-full border border-border-strong bg-surface-card px-4 py-2 text-sm font-medium text-ink hover:bg-surface-muted"
              }
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <ul
        key={selectedCategory}
        className="cbc-panel-enter mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visibleActivities.map((activity) => (
          <li key={activity.id}>
            <Card className="h-full p-5">
              <Badge variant="brand">{activity.categoryLabel}</Badge>
              <h3 className="mt-3 text-base font-semibold text-ink">
                {activity.title}
              </h3>
            </Card>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-sm text-ink-muted">
        Nota: este catálogo navegable es de referencia y{" "}
        <strong>no equivale a 24 sesiones profesionales mensuales</strong>.
      </p>
    </section>
  );
}
