import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-shell";
import { isLocale, locales } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://dermazanouni.ma"),
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <SiteFrame locale={locale}>{children}</SiteFrame>
    </div>
  );
}
