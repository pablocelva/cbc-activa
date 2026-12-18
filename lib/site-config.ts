export const siteConfig = {
  /** Marca corta y nombre completo (fácil de cambiar si se adopta MiRuta CBC). */
  brandName: "CBC",
  fullName: "Centro de Bienestar Cerebral",
  portalName: "Mi CBC",

  /** Identidad editorial (manual-web.txt v1.0). */
  location: "Antofagasta, Chile",
  tagline: "Ciencia · Innovación · Comunidad",
  seal: "Estandarizamos la calidad de la intervención, no la vida de las personas.",
  purpose: "Llegar a tiempo cambia el futuro.",
  seoDescription:
    "Centro de Bienestar Cerebral en Antofagasta. Planes personalizados de envejecimiento activo, encuentros comunitarios y soluciones de bienestar para empresas.",

  /** Aviso obligatorio socioeducativo/preventivo. */
  medicalDisclaimer:
    "Nuestro acompañamiento es socioeducativo y preventivo. No reemplaza la evaluación, el diagnóstico ni los tratamientos de los profesionales de salud.",

  /** Contacto y redes (placeholders hasta confirmación oficial). */
  instagramHandle: "cbc.bienestarcerebral",
  instagramUrl: "https://www.instagram.com/cbc.bienestarcerebral/",
  contactEmail: "contacto@cbc.cl",

  /** Flags de visibilidad de secciones (evitar comentar JSX). */
  features: {
    showCompaniesProgram: true,
  },
} as const;
