"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { FontSizeControl } from "./FontSizeControl";
import { MobileNavDrawer } from "./MobileNavDrawer";

type NavItem = {
  href: string;
  label: string;
  symbol: string;
  matchPrefix?: string;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/admin", label: "Resumen general", symbol: "◫" },
  {
    href: "/personas-mayores",
    label: "Personas mayores",
    symbol: "🌱",
    matchPrefix: "/personas-mayores",
  },
  { href: "/admin#profesionales", label: "Profesionales", symbol: "🤝" },
  {
    href: "/admin#familias",
    label: "Familias y cuidadores",
    symbol: "💚",
  },
  { href: "/admin#usuarios", label: "Usuarios y permisos", symbol: "🔐" },
  { href: "/admin#configuracion", label: "Configuración", symbol: "⚙️" },
];

export function Sidebar({ footer }: { footer?: React.ReactNode }) {
  const pathname = usePathname();

  function isActive(item: NavItem): boolean {
    if (item.href.includes("#")) return false;
    if (item.matchPrefix) {
      return (
        pathname === item.matchPrefix ||
        pathname.startsWith(`${item.matchPrefix}/`)
      );
    }
    return pathname === item.href;
  }

  function renderNavLinks() {
    return (
      <ul className="list-none space-y-2">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "block min-h-11 rounded-lg bg-sidebar-active px-4 py-3 text-sm font-medium text-white transition-colors"
                    : "block min-h-11 rounded-lg px-4 py-3 text-sm text-brand-soft transition-colors hover:bg-sidebar-hover hover:text-white"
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

  return (
    <>
      {/* Barra compacta móvil con menú hamburguesa en overlay */}
      <header
        style={{ viewTransitionName: "cbc-admin-mobile-bar" }}
        className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-sidebar-border bg-sidebar px-4 py-3 text-white md:hidden"
      >
        <Link href="/admin" className="min-w-0">
          <span className="block truncate font-heading text-lg font-bold text-white">
            {siteConfig.portalName}
          </span>
          <span className="block truncate text-xs text-brand-soft">
            Administración
          </span>
        </Link>

        <MobileNavDrawer
          label="Menú de administración"
          title={siteConfig.portalName}
          subtitle={siteConfig.fullName}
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

            {footer && (
              <div className="border-t border-sidebar-border pt-5">
                {footer}
              </div>
            )}
          </div>
        </MobileNavDrawer>
      </header>

      {/* Sidebar fijo en escritorio */}
      <aside
        style={{ viewTransitionName: "cbc-admin-sidebar" }}
        className="hidden bg-sidebar p-6 text-white md:block md:min-h-screen md:w-64 md:shrink-0"
      >
        <div className="mb-8">
          <Link
            href="/admin"
            className="block font-heading text-2xl font-bold text-white"
          >
            {siteConfig.portalName}
          </Link>
          <p className="mt-1 text-sm text-brand-soft">{siteConfig.fullName}</p>
          <div className="mt-4">
            <FontSizeControl tone="dark" />
          </div>
        </div>

        <p
          id="nav-admin-heading"
          className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-soft"
        >
          Administración
        </p>

        <nav aria-labelledby="nav-admin-heading">{renderNavLinks()}</nav>

        {footer && (
          <div className="mt-10 border-t border-sidebar-border pt-5">
            {footer}
          </div>
        )}
      </aside>
    </>
  );
}
