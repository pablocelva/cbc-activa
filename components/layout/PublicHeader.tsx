"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonStyles } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { FontSizeControl } from "./FontSizeControl";
import { MobileNavDrawer } from "./MobileNavDrawer";

type NavLink = { href: string; label: string };

function getNavLinks(): NavLink[] {
  const links: NavLink[] = [
    { href: "/", label: "Inicio" },
    { href: "/quienes-somos", label: "Quiénes somos" },
    { href: "/metodologia", label: "Metodología" },
    { href: "/personas-y-familias", label: "Programas" },
  ];

  if (siteConfig.features.showCompaniesProgram) {
    links.push({ href: "/empresas-y-convenios", label: "Empresas" });
  }

  links.push({ href: "/contacto", label: "Contacto" });
  return links;
}

export function PublicHeader() {
  const pathname = usePathname();
  const navLinks = getNavLinks();

  function isActive(href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      style={{ viewTransitionName: "cbc-public-header" }}
      className="sticky top-0 z-30 border-b border-border bg-surface-card/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 md:px-6">
        <Link href="/" className="min-w-0 shrink-0">
          <span className="block font-heading text-xl font-bold tracking-tight text-brand">
            {siteConfig.brandName}
          </span>
          <span className="hidden text-xs text-ink-muted sm:block">
            {siteConfig.fullName}
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          <ul className="flex list-none items-center gap-1">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={
                      active
                        ? "rounded-lg bg-brand-soft px-3 py-2 text-sm font-semibold text-brand-strong transition-colors"
                        : "rounded-lg px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <FontSizeControl />
          </div>

          <Link
            href="/login"
            className={buttonStyles({
              variant: "primary",
              size: "md",
              className: "hidden sm:inline-flex",
            })}
          >
            {siteConfig.portalName}
          </Link>

          <MobileNavDrawer
            label="Menú principal"
            title={siteConfig.brandName}
            subtitle={siteConfig.fullName}
            tone="light"
            triggerClassName="lg:hidden"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3 rounded-xl bg-surface p-3 sm:hidden">
                <span className="text-xs font-semibold text-ink">
                  Tamaño de letra
                </span>
                <FontSizeControl />
              </div>

              <ul className="list-none space-y-1.5">
                {navLinks.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={
                          active
                            ? "block min-h-12 rounded-xl bg-brand-soft px-4 py-3 text-base font-semibold text-brand-strong transition-colors"
                            : "block min-h-12 rounded-xl px-4 py-3 text-base font-medium text-ink transition-colors hover:bg-surface-muted"
                        }
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-border pt-4">
                <Link
                  href="/login"
                  className={buttonStyles({
                    variant: "primary",
                    size: "lg",
                    fullWidth: true,
                  })}
                >
                  Ingresar a {siteConfig.portalName}
                </Link>
              </div>
            </div>
          </MobileNavDrawer>
        </div>
      </div>
    </header>
  );
}
