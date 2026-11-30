import type { Metadata } from "next";
import { clinic } from "@/config/clinic";

export const locales = ["fr", "ar"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localizedPath(locale: Locale, path = "") {
  const normalizedPath = path.replace(/^\/+|\/+$/g, "");
  const prefix = locale === "fr" ? "" : `/${locale}`;
  return `${prefix}${normalizedPath ? `/${normalizedPath}` : ""}` || "/";
}

export function pageMetadata(locale: Locale, title: string, description: string, path = ""): Metadata {
  const canonical = `${clinic.website}${localizedPath(locale, path)}`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "fr-MA": `${clinic.website}${localizedPath("fr", path)}`,
        "ar-MA": `${clinic.website}${localizedPath("ar", path)}`,
        "x-default": `${clinic.website}${localizedPath("fr", path)}`,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_MA" : "ar_MA",
      siteName: clinic.name,
      title,
      description,
      url: canonical,
      images: [{ url: "/images/accueil-reception-final-hd.jpg", alt: "Espace d'accueil du cabinet" }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const navigation = {
  fr: [
    { href: "", label: "Accueil" },
    { href: "specialites", label: "Spécialités" },
    { href: "traitements", label: "Traitements" },
    { href: "cabinet", label: "Le Cabinet" },
    { href: "conseils", label: "Conseils & Actualités" },
    { href: "contact", label: "Contact" },
  ],
  ar: [
    { href: "", label: "الرئيسية" },
    { href: "specialites", label: "التخصصات" },
    { href: "traitements", label: "العلاجات" },
    { href: "cabinet", label: "العيادة" },
    { href: "conseils", label: "نصائح" },
    { href: "contact", label: "اتصل بنا" },
  ],
} as const;
