import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personas mayores",
  robots: { index: false, follow: false },
};

export default function PersonasMayoresLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
