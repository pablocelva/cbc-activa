import type { ReactNode } from "react";
import { IconChevronDown } from "@/components/ui/Icons";

export interface AccordionItem {
  id: string;
  title: string;
  /** Etiqueta breve opcional a la izquierda o derecha (en sentence case). */
  meta?: string;
  content: ReactNode;
  defaultOpen?: boolean;
}

interface AccordionProps {
  items: readonly AccordionItem[];
  /** Agrupa los <details> para que abrir uno cierre el anterior (HTML5 nativo). */
  groupName?: string;
  className?: string;
}

/**
 * Acordeón editorial basado en `<details>` y `<summary>` nativos de HTML5.
 * Cero JS requerido, accesible por teclado/lector de pantalla y visible sin scripts.
 */
export function Accordion({ items, groupName, className = "" }: AccordionProps) {
  return (
    <div
      className={[
        "divide-y divide-border border-y border-border",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {items.map((item) => (
        <details
          key={item.id}
          name={groupName}
          open={item.defaultOpen}
          className="cbc-accordion group py-1"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-left font-heading text-base font-semibold text-ink transition-colors hover:text-brand sm:text-lg">
            <span className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
              {item.meta && (
                <span className="font-sans text-sm font-semibold text-brand">
                  {item.meta}
                </span>
              )}
              <span className="min-w-0">{item.title}</span>
            </span>
            <IconChevronDown className="cbc-accordion-chevron h-5 w-5 shrink-0 text-brand" />
          </summary>

          <div className="pb-5 pr-4 text-base leading-7 text-ink-muted">
            {item.content}
          </div>
        </details>
      ))}
    </div>
  );
}
