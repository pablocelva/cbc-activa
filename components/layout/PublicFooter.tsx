import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-surface-card text-ink-muted">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-heading text-lg font-bold text-brand">
              {siteConfig.brandName} · {siteConfig.fullName}
            </p>
            <p className="mt-2 text-sm">{siteConfig.tagline}</p>
            <p className="mt-2 text-sm font-medium text-ink">
              {siteConfig.location}
            </p>
            <p className="mt-3 text-sm italic">“{siteConfig.seal}”</p>
          </div>

          <nav aria-label="Programas y secciones">
            <p className="text-sm font-semibold text-ink">Explorar</p>
            <ul className="mt-3 list-none space-y-2 text-sm">
              <li>
                <Link href="/quienes-somos" className="hover:text-brand hover:underline">
                  Quiénes somos
                </Link>
              </li>
              <li>
                <Link href="/metodologia" className="hover:text-brand hover:underline">
                  Nuestra metodología
                </Link>
              </li>
              <li>
                <Link href="/personas-y-familias" className="hover:text-brand hover:underline">
                  Mi Plan de Bienestar Cerebral
                </Link>
              </li>
              <li>
                <Link href="/encuentro-entre-aguas" className="hover:text-brand hover:underline">
                  Encuentro Entre Aguas
                </Link>
              </li>
              {siteConfig.features.showCompaniesProgram && (
                <li>
                  <Link href="/empresas-y-convenios" className="hover:text-brand hover:underline">
                    Empresas y Legado Activo
                  </Link>
                </li>
              )}
              <li>
                <Link href="/ciencia-y-sociedad" className="hover:text-brand hover:underline">
                  Ciencia y sociedad
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-brand hover:underline">
                  Contacto
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold text-ink">Legal y comunidad</p>
            <ul className="mt-3 list-none space-y-2 text-sm">
              <li>
                <Link href="/privacidad" className="hover:text-brand hover:underline">
                  Política de privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="hover:text-brand hover:underline">
                  Términos y condiciones
                </Link>
              </li>
              <li>
                <Link href="/soporte" className="hover:text-brand hover:underline">
                  Soporte y ayuda
                </Link>
              </li>
              <li>
                <Link href="/preguntas-frecuentes" className="hover:text-brand hover:underline">
                  Preguntas frecuentes
                </Link>
              </li>
              <li>
                <Link href="/eliminar-cuenta" className="hover:text-brand hover:underline">
                  Eliminar cuenta y datos
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand hover:underline"
                >
                  Instagram @{siteConfig.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-5 text-xs leading-5">
          <p>{siteConfig.medicalDisclaimer}</p>
          <p className="mt-2 font-medium text-ink">
            {siteConfig.brandName} · {siteConfig.purpose}
          </p>
        </div>
      </div>
    </footer>
  );
}
