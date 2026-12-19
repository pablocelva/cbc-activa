"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { FontSizeControl } from "./FontSizeControl";
import { MobileNavDrawer } from "./MobileNavDrawer";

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

  function renderNavLinks() {
    return (
      <ul className="list-none space-y-1.5">
        {PORTAL_NAV.map((item) => {
          const active = isActive(
            item.href,
            "exact" in item ? item.exact : false
          );
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "block min-h-11 rounded-lg bg-sidebar-active px-4 py-2.5 text-sm font-semibold text-white transition-colors"
                    : "block min-h-11 rounded-lg px-4 py-2.5 text-sm text-brand-soft transition-colors hover:bg-sidebar-hover hover:text-white"
                }
              >
                <span aria-hidden="true">{item.symbol}</span> {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  function renderFooterLinks() {
    return (
      <div className="space-y-2 border-t border-sidebar-border pt-5 text-sm">
        <Link
          href="/"
          className="block min-h-10 py-1 text-brand-soft underline hover:text-white"
        >
          ← Volver a la web pública
        </Link>
        <Link
          href="/soporte"
          className="block min-h-10 py-1 text-brand-soft underline hover:text-white"
        >
          Ayuda e instalación
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Barra compacta móvil con menú hamburguesa en overlay */}
      <header
        style={{ viewTransitionName: "cbc-portal-mobile-bar" }}
        className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-sidebar-border bg-sidebar px-4 py-3 text-white md:hidden"
      >
        <Link href="/mi-cbc" className="min-w-0">
          <span className="block truncate font-heading text-lg font-bold text-white">
            {siteConfig.portalName}
          </span>
          <span className="block truncate text-xs text-brand-soft">
            Espacio personal · Prototipo
          </span>
        </Link>

        <MobileNavDrawer
          label={`Menú de ${siteConfig.portalName}`}
          title={siteConfig.portalName}
          subtitle="Espacio personal · Prototipo"
          tone="dark"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-sidebar-border bg-sidebar-hover px-3 py-2.5">
              <span className="text-xs font-semibold text-brand-soft">
                Tamaño de letra
              </span>
              <FontSizeControl tone="dark" />
            </div>

            {renderNavLinks()}
            {renderFooterLinks()}
          </div>
        </MobileNavDrawer>
      </header>

      {/* Sidebar fijo en escritorio */}
      <aside
        style={{ viewTransitionName: "cbc-portal-sidebar" }}
        className="hidden bg-sidebar p-6 text-white md:block md:min-h-screen md:w-72 md:shrink-0"
      >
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

        <nav aria-labelledby="nav-portal-heading">{renderNavLinks()}</nav>

        <div className="mt-8">{renderFooterLinks()}</div>
      </aside>
    </>
  );
}
