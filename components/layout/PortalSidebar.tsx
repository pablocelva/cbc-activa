"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconBook,
  IconCompass,
  IconHome,
  IconPanelLeftClose,
  IconPanelLeftOpen,
  IconPuzzle,
  IconStar,
  IconTrend,
  IconUser,
} from "@/components/ui/Icons";
import { siteConfig } from "@/lib/site-config";
import { FontSizeControl } from "./FontSizeControl";
import { MobileNavDrawer } from "./MobileNavDrawer";

const PORTAL_NAV = [
  { href: "/mi-cbc", label: "Inicio", Icon: IconHome, exact: true },
  { href: "/mi-cbc/perfil", label: "Mi perfil", Icon: IconUser },
  {
    href: "/mi-cbc/proyecto-de-vida",
    label: "Mi Proyecto de Vida",
    Icon: IconBook,
  },
  {
    href: "/mi-cbc/dimensiones",
    label: "Mis seis dimensiones",
    Icon: IconCompass,
  },
  { href: "/mi-cbc/ludoteca", label: "Ludoteca", Icon: IconPuzzle },
  { href: "/mi-cbc/progreso", label: "Mi progreso", Icon: IconTrend },
  { href: "/mi-cbc/puntos", label: "Mis puntos y canjes", Icon: IconStar },
] as const;

export function PortalSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  function isActive(href: string, exact?: boolean): boolean {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function renderNavLinks(isCompact = false) {
    return (
      <ul className="list-none space-y-1.5">
        {PORTAL_NAV.map((item) => {
          const active = isActive(
            item.href,
            "exact" in item ? item.exact : false
          );
          const { Icon } = item;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-label={isCompact ? item.label : undefined}
                title={isCompact ? item.label : undefined}
                className={[
                  "flex min-h-11 items-center rounded-lg text-sm transition-colors",
                  isCompact ? "justify-center px-2 py-2.5" : "gap-3 px-3.5 py-2.5",
                  active
                    ? "bg-sidebar-active font-semibold text-white"
                    : "text-brand-soft hover:bg-sidebar-hover hover:text-white",
                ].join(" ")}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!isCompact && (
                  <span className="cbc-sidebar-content truncate whitespace-nowrap">
                    {item.label}
                  </span>
                )}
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
          className="block min-h-10 py-1 text-brand-soft underline underline-offset-4 hover:text-white"
        >
          Volver a la web pública
        </Link>
        <Link
          href="/soporte"
          className="block min-h-10 py-1 text-brand-soft underline underline-offset-4 hover:text-white"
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
            Espacio personal (prototipo)
          </span>
        </Link>

        <MobileNavDrawer
          label={`Menú de ${siteConfig.portalName}`}
          title={siteConfig.portalName}
          subtitle="Espacio personal (prototipo)"
          tone="dark"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-sidebar-border bg-sidebar-hover px-3 py-2.5">
              <span className="text-xs font-semibold text-brand-soft">
                Tamaño de letra
              </span>
              <FontSizeControl tone="dark" />
            </div>

            {renderNavLinks(false)}
            {renderFooterLinks()}
          </div>
        </MobileNavDrawer>
      </header>

      {/* Sidebar fijo (sticky) con scroll independiente y modo contraíble en tablet/escritorio */}
      <aside
        style={{ viewTransitionName: "cbc-portal-sidebar" }}
        className={[
          "cbc-sidebar-rail cbc-sidebar-scroll hidden overflow-x-hidden bg-sidebar text-white md:sticky md:top-0 md:flex md:h-dvh md:shrink-0 md:flex-col md:overflow-y-auto md:overscroll-y-contain",
          collapsed ? "md:w-20 md:px-3 md:py-5" : "md:w-72 md:p-6",
        ].join(" ")}
      >
        <div
          className={[
            "mb-6 flex items-start gap-2",
            collapsed ? "flex-col items-center" : "justify-between",
          ].join(" ")}
        >
          {!collapsed && (
            <div className="cbc-sidebar-content min-w-0">
              <Link
                href="/mi-cbc"
                className="block truncate whitespace-nowrap font-heading text-2xl font-bold text-white"
              >
                {siteConfig.portalName}
              </Link>
              <p className="mt-1 whitespace-nowrap text-xs text-brand-soft">
                Espacio personal (prototipo)
              </p>
            </div>
          )}

          <button
            type="button"
            aria-expanded={!collapsed}
            aria-label={
              collapsed ? "Expandir menú lateral" : "Contraer menú lateral"
            }
            title={collapsed ? "Expandir menú" : "Contraer menú"}
            onClick={() => setCollapsed((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sidebar-border bg-sidebar-hover text-brand-soft transition-colors hover:bg-brand hover:text-white"
          >
            {collapsed ? (
              <IconPanelLeftOpen className="h-5 w-5" />
            ) : (
              <IconPanelLeftClose className="h-5 w-5" />
            )}
          </button>
        </div>

        {!collapsed && (
          <div className="cbc-sidebar-content mb-6">
            <FontSizeControl tone="dark" />
          </div>
        )}

        <nav
          aria-label={`Navegación de ${siteConfig.portalName}`}
          className="flex-1"
        >
          {renderNavLinks(collapsed)}
        </nav>

        {!collapsed && (
          <div className="cbc-sidebar-content mt-8">{renderFooterLinks()}</div>
        )}
      </aside>
    </>
  );
}
