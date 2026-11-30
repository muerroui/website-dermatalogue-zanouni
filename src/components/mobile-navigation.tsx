"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronRight, Menu, X } from "lucide-react";
import { localizedPath, navigation, type Locale } from "@/lib/site";

export function MobileNavigation({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1101px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <div className={`mobile-menu${open ? " is-open" : ""}`}>
      <button
        ref={triggerRef}
        className="mobile-menu-trigger"
        type="button"
        aria-label={open
          ? locale === "fr" ? "Fermer le menu" : "إغلاق القائمة"
          : locale === "fr" ? "Ouvrir le menu" : "فتح القائمة"}
        aria-expanded={open}
        aria-controls={open ? `mobile-navigation-${locale}` : undefined}
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        {open
          ? <X size={21} aria-hidden="true" />
          : <Menu size={21} aria-hidden="true" />}
      </button>
      {open && (
        <>
          <button
            className="mobile-menu-backdrop"
            type="button"
            aria-label={locale === "fr" ? "Fermer le menu" : "إغلاق القائمة"}
            onClick={close}
          />
          <nav
            id={`mobile-navigation-${locale}`}
            className="mobile-menu-panel"
            aria-label={locale === "fr" ? "Navigation mobile" : "التنقل عبر الهاتف"}
          >
            <div className="mobile-menu-links">
              {navigation[locale].map((item) => (
                <Link
                  key={item.href}
                  href={localizedPath(locale, item.href)}
                  onClick={close}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mobile-menu-actions">
              <Link
                className="mobile-menu-booking"
                href={localizedPath(locale, "rendez-vous")}
                onClick={close}
              >
                <CalendarDays size={18} aria-hidden="true" />
                <span>{locale === "fr" ? "Prendre rendez-vous" : "طلب موعد"}</span>
                <ChevronRight size={18} aria-hidden="true" />
              </Link>
              <div className="language-switch language-switch-full" role="group" aria-label={locale === "fr" ? "Langue du site" : "لغة الموقع"}>
                <span className="language-switch-current" aria-current="page" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
                  {locale === "fr" ? "FR" : "العربية"}
                </span>
                <Link
                  className="language-switch-link"
                  href={localizedPath(locale === "fr" ? "ar" : "fr")}
                  lang={locale === "fr" ? "ar" : "fr"}
                  onClick={close}
                >
                  {locale === "fr" ? "العربية" : "Français"}
                </Link>
              </div>
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
