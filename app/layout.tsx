import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "aquilasdev | Fullstack Dev & Tech Creator - Software Engineer",
  description:
    "Développeur Fullstack & concepteur de produits digitaux. Architectures robustes et applications web optimisées.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}