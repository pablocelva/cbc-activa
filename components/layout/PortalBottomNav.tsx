"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconCompass,
  IconHome,
  IconPuzzle,
  IconStar,
} from "@/components/ui/Icons";
import { siteConfig } from "@/lib/site-config";

const BOTTOM_TABS = [
  { href: "/mi-cbc", label: "Inicio", Icon: IconHome, exact: true },
  { href: "/mi-cbc/ludoteca", label: "Ludoteca", Icon: IconPuzzle },
  { href: "/mi-cbc/dimensiones", label: "Mi plan", Icon: IconCompass },
  { href: "/mi-cbc/puntos", label: "Puntos", Icon: IconStar },
] as const;

/**
 * Barra de navegación inferior fija en móvil y PWA instalada para `Mi CBC`.
 * Mantiene los 4 accesos principales al alcance del pulgar, anclada durante ViewTransitions.
 */
export function PortalBottomNav() {
  const pathname = usePathname();

  function isActive(href: string, exact?: boolean): boolean {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <nav
      aria-label={`Accesos rápidos de ${siteConfig.portalName}`}
      style={{ viewTransitionName: "cbc-portal-bottom-nav" }}
      className="cbc-bottom-nav cbc-no-select fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface-card/95 backdrop-blur-sm md:hidden"
    >
      <ul className="mx-auto grid max-w-lg list-none grid-cols-4">
        {BOTTOM_TABS.map((tab) => {
          const active = isActive(
            tab.href,
            "exact" in tab ? tab.exact : false
          );
          const { Icon } = tab;
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "flex min-h-15 flex-col items-center justify-center gap-1 px-2 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "text-brand-strong"
                    : "text-ink-muted hover:text-ink",
                ].join(" ")}
              >
                <span
                  className={[
                    "inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors",
                    active ? "bg-brand-soft text-brand" : "",
                  ].join(" ")}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="truncate">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
