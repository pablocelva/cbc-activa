import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CBC Activa — Centro de Bienestar Cerebral",
    template: "%s | CBC Activa",
  },
  description:
    "CBC Activa conecta a personas mayores, familias y profesionales para acompañar un envejecimiento activo, significativo y participativo.",
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "CBC Activa",
    title: "CBC Activa — Centro de Bienestar Cerebral",
    description:
      "CBC Activa conecta a personas mayores, familias y profesionales para acompañar un envejecimiento activo, significativo y participativo.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-CL"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-3 focus:text-base focus:font-semibold focus:text-white"
        >
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  );
}
