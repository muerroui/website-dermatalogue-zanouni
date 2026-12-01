import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import "./home-mobile.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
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
    <html lang="fr" dir="ltr" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable}`}>
      <body>
        {children}
        <Script id="google-tag-data-layer" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`}
        </Script>
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TNXQT249"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
