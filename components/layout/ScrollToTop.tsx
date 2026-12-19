"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Garantiza que cada cambio de ruta vuelva al inicio real de la página (y = 0).
 * Evita que el scrollIntoView de Next.js App Router sobre el segmento hijo
 * salte por debajo de cabeceras sticky o avisos superiores (como en Mi CBC).
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const frameId = requestAnimationFrame(() => {
      if (!window.location.hash && window.scrollY > 0) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    });

    return () => cancelAnimationFrame(frameId);
  }, [pathname]);

  return null;
}
