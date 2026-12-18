"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { FontSizeControl } from "./FontSizeControl";

const PORTAL_NAV = [
  { href: "/mi-cbc", label: "Inicio", symbol: "🏠", exact: true },
  { href: "/mi-cbc/perfil", label: "Mi perfil", symbol: "👤" },
  {
    href: "/mi-cbc/proyecto-de-vida",
    label: "Mi Proyecto de Vida",
    symbol: "📓",
  },
  {
    href: "/mi-cbc/dimensiones",
    label: "Mis seis dimensiones",
    symbol: "🧭",
  },
  { href: "/mi-cbc/ludoteca", label: "Ludoteca", symbol: "🎲" },
  { href: "/mi-cbc/progreso", label: "Mi progreso", symbol: "📈" },
  { href: "/mi-cbc/puntos", label: "Mis puntos y canjes", symbol: "⭐" },
] as const;

export function PortalSidebar() {
  const pathname = usePathname();

  function isActive(href: string, exact?: boolean): boolean {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <aside className="w-full bg-sidebar p-6 text-white md:min-h-screen md:w-72 md:shrink-0">
      <div className="mb-6">
        <Link
          href="/mi-cbc"
          className="block font-heading text-2xl font-bold text-white"
        >
          {siteConfig.portalName}
        </Link>
        <p className="mt-1 text-xs text-brand-soft">
          Espacio personal · Prototipo
        </p>
        <div className="mt-4">
          <FontSizeControl tone="dark" />
        </div>
      </div>

      <p
        id="nav-portal-heading"
        className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-soft"
      >
        Mi espacio
      </p>

      <nav aria-labelledby="nav-portal-heading">
        <ul className="list-none space-y-1.5">
          {PORTAL_NAV.map((item) => {
            const active = isActive(item.href, "exact" in item ? item.exact : false);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "block min-h-11 rounded-lg bg-sidebar-active px-4 py-2.5 text-sm font-semibold text-white"
                      : "block min-h-11 rounded-lg px-4 py-2.5 text-sm text-brand-soft hover:bg-sidebar-hover hover:text-white"
                  }
                >
                  <span aria-hidden="true">{item.symbol}</span> {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-8 space-y-2 border-t border-sidebar-border pt-5 text-sm">
        <Link href="/" className="block text-brand-soft underline hover:text-white">
          ← Volver a la web pública
        </Link>
        <Link
          href="/soporte"
          className="block text-brand-soft underline hover:text-white"
        >
          Ayuda e instalación
        </Link>
      </div>
    </aside>
  );
}
