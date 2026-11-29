import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";
import { locales, localizedPath } from "@/lib/site";
import { specialtyPillars } from "@/lib/specialty-pillars";

const publicPages = ["", "specialites", "traitements", "cabinet", "conseils", "contact"];
const specialtyPages = specialtyPillars.map(({ slug }) => `specialites/${slug}`);

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    [...publicPages, ...specialtyPages].map((path) => ({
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
