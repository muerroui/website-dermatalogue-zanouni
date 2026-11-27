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

export const metadata: Metadata = {
  title: {
    default: "Centre de Dermatologie Dr Zanouni | Kénitra",
    template: "%s | Centre de Dermatologie Dr Zanouni",
  },
  description:
    "Retrouvez les coordonnées et informations pratiques du Centre de dermatologie Dr Zanouni à Kénitra, Maroc.",
  metadataBase: new URL("https://dermazanouni.ma"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
