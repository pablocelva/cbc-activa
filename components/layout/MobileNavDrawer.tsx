"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

export interface MobileNavDrawerProps {
  /** Nombre accesible del diálogo (ej. "Menú principal"). */
  label: string;
  /** Título visible en la cabecera del panel deslizante. */
  title: string;
  /** Subtítulo opcional bajo el título. */
  subtitle?: string;
  /** Esquema de color del panel y del botón disparador. */
  tone?: "light" | "dark";
  /** Contenido del cajón; cierra automáticamente al navegar en cualquier enlace. */
  children: React.ReactNode;
  /** Clases extra para el botón disparador (ej. `lg:hidden` o `md:hidden`). */
  triggerClassName?: string;
}

export function MobileNavDrawer({
  label,
  title,
  subtitle,
  tone = "light",
  children,
  triggerClassName = "",
}: MobileNavDrawerProps) {
  const drawerId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const isOpeningRef = useRef(false);
  const [isOpen, setIsOpen] = useState(false);

  const openDrawer = useCallback(async () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller || dialog.open) return;

    isOpeningRef.current = true;
    dialog.showModal();

    // Fallback para navegadores sin `scroll-initial-target: nearest` (Firefox/Safari).
    if (
      typeof CSS !== "undefined" &&
      !CSS.supports("scroll-initial-target", "nearest")
    ) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
    }

    scroller.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  const closeDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller || !dialog.open) return;

    isOpeningRef.current = false;

    // En jsdom o entornos sin layout real (`offsetWidth === 0`), cerrar directo.
    if (scroller.offsetWidth === 0) {
      dialog.close();
      setIsOpen(false);
      return;
    }

    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    // 1. IntersectionObserver: fuente de verdad para estado abierto/cerrado.
    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
    let observer: IntersectionObserver | null = null;

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries.at(-1);
          if (!entry) return;
          if (entry.intersectionRatio < visibleThreshold) {
            if (!isOpeningRef.current) {
              if (dialog.open) dialog.close();
              setIsOpen(false);
            }
          } else if (entry.intersectionRatio >= 0.99) {
            isOpeningRef.current = false;
            setIsOpen(true);
          }
        },
        { root: dialog, threshold: [visibleThreshold, 1] }
      );
      observer.observe(sheet);
    }

    // 2. Fallback para backdrop fade si el navegador no soporta scroll-driven animations.
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "scroll()");

    const handleScroll = () => {
      if (sheet.offsetWidth === 0) return;
      const ratio = Math.max(
        0,
        Math.min(1, 1 - scroller.scrollLeft / sheet.offsetWidth)
      );
      dialog.style.setProperty("--drawer-backdrop", String(ratio));
    };

    if (!supportsScrollTimeline) {
      scroller.addEventListener("scroll", handleScroll, { passive: true });
    }

    // 3. Click fuera de la hoja (light-dismiss) o en enlace de navegación.
    const handleDialogClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target || !sheet.contains(target)) {
        closeDrawer();
        return;
      }
      if (target.closest("a[href], [data-drawer-close]")) {
        closeDrawer();
      }
    };

    // 4. Tecla Escape: prevenir cierre instantáneo para deslizar hacia afuera.
    const handleCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      } else {
        setIsOpen(false);
      }
    };

    dialog.addEventListener("click", handleDialogClick);
    dialog.addEventListener("cancel", handleCancel);

    return () => {
      observer?.disconnect();
      if (!supportsScrollTimeline) {
        scroller.removeEventListener("scroll", handleScroll);
      }
      dialog.removeEventListener("click", handleDialogClick);
      dialog.removeEventListener("cancel", handleCancel);
    };
  }, [closeDrawer]);

  const triggerColors =
    tone === "dark"
      ? "border-sidebar-border bg-sidebar-hover text-white hover:bg-brand"
      : "border-border-strong bg-surface-card text-ink hover:bg-surface-muted";

  const sheetColors =
    tone === "dark"
      ? "bg-sidebar text-white"
      : "bg-surface-card text-ink";

  const headerBorder =
    tone === "dark" ? "border-sidebar-border" : "border-border";

  const closeBtnColors =
    tone === "dark"
      ? "border-sidebar-border bg-sidebar-hover text-white hover:bg-brand"
      : "border-border-strong bg-surface-muted text-ink hover:bg-surface";

  return (
    <>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={drawerId}
        aria-label={isOpen ? `Cerrar ${label.toLowerCase()}` : `Abrir ${label.toLowerCase()}`}
        onClick={() => void openDrawer()}
        className={[
          "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-semibold transition-colors",
          triggerColors,
          triggerClassName,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <span>Menú</span>
      </button>

      <dialog ref={dialogRef} id={drawerId} aria-label={label} className="cbc-drawer">
        <div ref={scrollerRef} className="cbc-drawer-scroller">
          <nav
            ref={sheetRef}
            aria-label={label}
            className={["cbc-drawer-sheet shadow-2xl", sheetColors].join(" ")}
          >
            <div
              className={[
                "flex items-center justify-between gap-3 border-b px-5 py-4",
                headerBorder,
              ].join(" ")}
            >
              <div className="min-w-0">
                <p className="truncate font-heading text-lg font-bold">
                  {title}
                </p>
                {subtitle && (
                  <p
                    className={
                      tone === "dark"
                        ? "truncate text-xs text-brand-soft"
                        : "truncate text-xs text-ink-muted"
                    }
                  >
                    {subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                aria-label={`Cerrar ${label.toLowerCase()}`}
                className={[
                  "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 text-sm font-semibold transition-colors",
                  closeBtnColors,
                ].join(" ")}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6l-12 12" />
                </svg>
                <span className="sr-only sm:not-sr-only">Cerrar</span>
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-5">{children}</div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
