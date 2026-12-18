import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000";

const PUBLIC_ROUTES: readonly {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/quienes-somos", changeFrequency: "monthly", priority: 0.8 },
  { path: "/metodologia", changeFrequency: "monthly", priority: 0.8 },
  { path: "/personas-y-familias", changeFrequency: "weekly", priority: 0.9 },
  { path: "/encuentro-entre-aguas", changeFrequency: "weekly", priority: 0.8 },
  { path: "/empresas-y-convenios", changeFrequency: "monthly", priority: 0.9 },
  { path: "/ciencia-y-sociedad", changeFrequency: "weekly", priority: 0.7 },
  { path: "/contacto", changeFrequency: "monthly", priority: 0.8 },
  { path: "/preguntas-frecuentes", changeFrequency: "monthly", priority: 0.7 },
  { path: "/soporte", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacidad", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terminos", changeFrequency: "yearly", priority: 0.4 },
  { path: "/eliminar-cuenta", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => ({
    url: route.path === "/" ? siteUrl : `${siteUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
