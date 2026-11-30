"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localizedPath, type Locale } from "@/lib/site";

export function LanguageSwitchLink({ locale, onClick }: { locale: Locale; onClick?: () => void }) {
  const pathname = usePathname();
  const targetLocale = locale === "fr" ? "ar" : "fr";
  const pagePath = (pathname ?? "").replace(/^\/(?:ar|fr)(?=\/|$)/, "");

  return (
    <Link
      className="language-switch-link"
      href={localizedPath(targetLocale, pagePath)}
      lang={targetLocale}
      onClick={onClick}
    >
      {locale === "fr" ? "العربية" : "Français"}
    </Link>
  );
}
