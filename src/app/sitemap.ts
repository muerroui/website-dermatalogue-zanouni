import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";
import { locales, localizedPath } from "@/lib/site";

const publicPages = ["", "specialites", "traitements", "cabinet", "conseils", "contact", "rendez-vous"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    publicPages.map((path) => ({
      url: `${clinic.website}${localizedPath(locale, path)}`,
      alternates: {
        languages: {
          "fr-MA": `${clinic.website}${localizedPath("fr", path)}`,
          "ar-MA": `${clinic.website}${localizedPath("ar", path)}`,
          "x-default": `${clinic.website}${localizedPath("fr", path)}`,
        },
      },
    })),
  );
}
