import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/mi-cbc",
    name: `${siteConfig.portalName} — ${siteConfig.fullName}`,
    short_name: siteConfig.portalName,
    description: siteConfig.seoDescription,
    start_url: "/mi-cbc?source=pwa",
    scope: "/",
    display: "standalone",
    background_color: "#F4F1EB",
    theme_color: "#126E73",
    lang: "es-CL",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    shortcuts: [
      {
        name: "Ludoteca digital",
        short_name: "Ludoteca",
        url: "/mi-cbc/ludoteca",
      },
      {
        name: "Mi Proyecto de Vida",
        short_name: "Cuaderno",
        url: "/mi-cbc/proyecto-de-vida",
      },
      {
        name: "Mis puntos y canjes",
        short_name: "Puntos",
        url: "/mi-cbc/puntos",
      },
    ],
  };
}
