import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BM Web Agency — Création de sites web au Maroc",
  description: "Sites vitrines, boutiques e-commerce, réservation et applications web sur mesure. Design premium, développement et accompagnement par BM Web Agency.",
  openGraph: { title: "BM Web Agency", description: "Des expériences web qui font la différence.", type: "website", locale: "fr_MA" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
