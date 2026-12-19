"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconBook,
  IconCompass,
  IconHome,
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
          const { Icon } = item;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "flex min-h-11 items-center gap-3 rounded-lg bg-sidebar-active px-3.5 py-2.5 text-sm font-semibold text-white transition-colors"
                    : "flex min-h-11 items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm text-brand-soft transition-colors hover:bg-sidebar-hover hover:text-white"
                }
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span>{item.label}</span>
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
            Espacio personal (prototipo)
          </p>
          <div className="mt-4">
            <FontSizeControl tone="dark" />
          </div>
        </div>

        <nav aria-label={`Navegación de ${siteConfig.portalName}`}>
          {renderNavLinks()}
        </nav>

        <div className="mt-8">{renderFooterLinks()}</div>
      </aside>
    </>
  );
}
