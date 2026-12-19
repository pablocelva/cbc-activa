"use client";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useDemoPortal } from "../hooks/useDemoPortal";

export function ProgressOverview() {
  const { state } = useDemoPortal();

  return (
    <section>
      <h2 className="text-xl font-bold text-ink">Actividades recientes</h2>
      <ul className="mt-4 list-none space-y-3">
        {state.recentActivities.map((item) => (
          <li key={item.id}>
            <Card className="flex flex-wrap items-center justify-between gap-2 p-4">
              <div>
                <p className="font-semibold text-ink">{item.title}</p>
                <p className="text-sm text-ink-muted">{item.note}</p>
              </div>
              <Badge variant="neutral">{item.date}</Badge>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
