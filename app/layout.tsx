import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "En Contexto con Mario Hernández | Radio Fórmula Morelia",
  description:
    "Programa de entrevistas y análisis con voces relevantes de Morelia y Michoacán. Escucha Radio Fórmula Morelia 105.1 FM en vivo.",
  metadataBase: new URL("https://encontextoradio.com"),
  openGraph: {
    title: "En Contexto con Mario Hernández",
    description:
      "Entrevistas, análisis y conversación pública desde Radio Fórmula Morelia 105.1 FM.",
    type: "website",
    locale: "es_MX"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
