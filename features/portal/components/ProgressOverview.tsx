"use client";

import { Badge } from "@/components/ui/Badge";
import { useDemoPortal } from "../hooks/useDemoPortal";

export function ProgressOverview() {
  const { state } = useDemoPortal();

  return (
    <section>
      <h2 className="text-xl font-bold text-ink">Actividades recientes</h2>
      <ul className="mt-4 list-none divide-y divide-border border-y border-border bg-surface-card px-5">
        {state.recentActivities.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-2 py-4"
          >
            <div>
              <p className="font-semibold text-ink">{item.title}</p>
              <p className="text-sm text-ink-muted">{item.note}</p>
            </div>
            <Badge variant="neutral">{item.date}</Badge>
          </li>
        ))}
      </ul>
    </section>
  );
}
