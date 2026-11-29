import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BM Web Agency — Votre présence digitale, pensée autrement",
  description:
    "BM Web Agency conçoit des sites web premium, rapides et sur mesure pour faire grandir votre activité.",
  metadataBase: new URL("https://bmwebagency.ma"),
  openGraph: {
    title: "BM Web Agency",
    description: "Des expériences web qui font la différence.",
    type: "website",
    locale: "fr_MA",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
