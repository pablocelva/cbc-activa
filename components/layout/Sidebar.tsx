"use client";

import { useState, type ComponentType, type SVGProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconGrid,
  IconPanelLeftClose,
  IconPanelLeftOpen,
  IconSettings,
  IconShield,
  IconSprout,
  IconUser,
  IconUsers,
} from "@/components/ui/Icons";
import { siteConfig } from "@/lib/site-config";
import { FontSizeControl } from "./FontSizeControl";
import { MobileNavDrawer } from "./MobileNavDrawer";

type NavItem = {
  href: string;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  matchPrefix?: string;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/admin", label: "Resumen general", Icon: IconGrid },
  {
    href: "/personas-mayores",
    label: "Personas mayores",
    Icon: IconSprout,
    matchPrefix: "/personas-mayores",
  },
  { href: "/admin#profesionales", label: "Profesionales", Icon: IconUser },
  {
    href: "/admin#familias",
    label: "Familias y cuidadores",
    Icon: IconUsers,
  },
  { href: "/admin#usuarios", label: "Usuarios y permisos", Icon: IconShield },
  { href: "/admin#configuracion", label: "Configuración", Icon: IconSettings },
];

export function Sidebar({ footer }: { footer?: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  function isActive(item: NavItem): boolean {
    if (item.matchPrefix) {
      return (
        pathname === item.matchPrefix ||
        pathname.startsWith(`${item.matchPrefix}/`)
      );
    }
    return pathname === item.href;
  }

  function renderNavLinks(isCompact = false) {
    return (
      <ul className="list-none space-y-2">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item);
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
                    ? "bg-sidebar-active font-medium text-white"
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

            {renderNavLinks(false)}

            {footer && (
              <div className="border-t border-sidebar-border pt-5">
                {footer}
              </div>
            )}
          </div>
        </MobileNavDrawer>
      </header>

      {/* Sidebar fijo (sticky) con scroll independiente y modo contraíble en tablet/escritorio */}
      <aside
        style={{ viewTransitionName: "cbc-admin-sidebar" }}
        className={[
          "cbc-sidebar-rail cbc-sidebar-scroll hidden overflow-x-hidden bg-sidebar text-white md:sticky md:top-0 md:flex md:h-dvh md:shrink-0 md:flex-col md:overflow-y-auto md:overscroll-y-contain",
          collapsed ? "md:w-20 md:px-3 md:py-5" : "md:w-64 md:p-6",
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
                href="/admin"
                className="block truncate whitespace-nowrap font-heading text-2xl font-bold text-white"
              >
                {siteConfig.portalName}
              </Link>
              <p className="mt-1 truncate whitespace-nowrap text-sm text-brand-soft">
                {siteConfig.fullName}
              </p>
            </div>
          )}

          <button
            type="button"
            aria-expanded={!collapsed}
            aria-label={
              collapsed
                ? "Expandir menú de administración"
                : "Contraer menú de administración"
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
          <div className="cbc-sidebar-content">
            <div className="mb-6">
              <FontSizeControl tone="dark" />
            </div>
            <p
              id="nav-admin-heading"
              className="mb-3 whitespace-nowrap text-sm font-semibold text-brand-soft"
            >
              Administración
            </p>
          </div>
        )}

        <nav
          aria-labelledby={collapsed ? undefined : "nav-admin-heading"}
          aria-label={collapsed ? "Navegación de administración" : undefined}
          className="flex-1"
        >
          {renderNavLinks(collapsed)}
        </nav>

        {!collapsed && footer && (
          <div className="cbc-sidebar-content mt-8 border-t border-sidebar-border pt-6">
            {footer}
          </div>
        )}
      </aside>
    </>
  );
}
