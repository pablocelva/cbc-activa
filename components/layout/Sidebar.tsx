"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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

  return (
    <aside className="w-full bg-slate-900 p-6 text-white md:min-h-screen md:w-64 md:shrink-0">
      <div className="mb-8">
        <Link href="/admin" className="block text-2xl font-bold text-white">
          CBC Activa
        </Link>
        <p className="mt-1 text-sm text-slate-300">
          Bienestar · Autonomía · Participación
        </p>
      </div>

      <p
        id="nav-admin-heading"
        className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300"
      >
        Administración
      </p>

      <nav aria-labelledby="nav-admin-heading">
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
                      ? "block rounded-lg bg-slate-700 px-4 py-3 text-sm font-medium text-white"
                      : "block rounded-lg px-4 py-3 text-sm text-slate-200 hover:bg-slate-800"
                  }
                >
                  <span aria-hidden="true">{item.symbol}</span> {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {footer && (
        <div className="mt-10 border-t border-slate-700 pt-5">{footer}</div>
      )}
    </aside>
  );
}
