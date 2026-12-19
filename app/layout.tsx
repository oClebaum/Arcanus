import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fim Velado RPG — Ficha de Sobrevivente",
  description: "Aplicação Web Mobile-First para a Mesa de RPG Fim Velado (Fortaleza 2020)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Public+Sans:wght@600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface font-body antialiased min-h-screen selection:bg-primary-container selection:text-white">
        {children}
      </body>
    </html>
  );
}
