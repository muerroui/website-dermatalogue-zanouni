import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Menu, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { clinic } from "@/config/clinic";
import { localizedPath, navigation, type Locale } from "@/lib/site";

export function SiteHeader({ locale }: { locale: Locale }) {
  const labels = navigation[locale];
  const booking = localizedPath(locale, "rendez-vous");
  return (
    <>
      <div className="topline">
        <div className="topline-inner">
          <a className="topline-location" href={clinic.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16} aria-hidden="true" />{locale === "fr" ? `${clinic.city}, ${clinic.country}` : "القنيطرة، المغرب"}</a>
          <span className="topline-divider" aria-hidden="true" />
          <a href={`tel:${clinic.telephoneInternational}`}><Phone size={16} aria-hidden="true" />{clinic.telephone}</a>
          <a className="topline-whatsapp" href={clinic.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} aria-hidden="true" />WhatsApp</a>
        </div>
      </div>
      <header className="header">
        <div className="nav-inner">
          <Link className="brand" href={localizedPath(locale)} aria-label={clinic.name}>
            <Image src="/images/embleme.webp" alt="" width={65} height={70} priority />
            <span className="brand-name">
              Centre de Dermatologie
              <small>Laser &amp; Esthétique</small>
              <span className="brand-doctor">Dr. Zanouni</span>
            </span>
          </Link>
          <nav className="nav-links" aria-label={locale === "fr" ? "Navigation principale" : "التنقل الرئيسي"}>
            {labels.map((item) => (
              <Link key={item.href} href={localizedPath(locale, item.href)}>{item.label}</Link>
            ))}
          </nav>
          <div className="nav-actions">
            <Link className="language-link" href={localizedPath(locale === "fr" ? "ar" : "fr")} lang={locale === "fr" ? "ar" : "fr"}>
              {locale === "fr" ? "العربية" : "Français"}
            </Link>
            <Link className="button button-primary button-small" href={booking}>
              <CalendarDays size={16} aria-hidden="true" />
              {locale === "fr" ? "Prendre rendez-vous" : "طلب موعد"}
            </Link>
            <details className="mobile-menu">
              <summary aria-label={locale === "fr" ? "Ouvrir le menu" : "فتح القائمة"}><Menu size={21} /></summary>
              <nav className="mobile-menu-panel" aria-label={locale === "fr" ? "Navigation mobile" : "التنقل عبر الهاتف"}>
                {labels.map((item) => (
                  <Link key={item.href} href={localizedPath(locale, item.href)}>{item.label}</Link>
                ))}
                <Link href={booking}>{locale === "fr" ? "Prendre rendez-vous" : "طلب موعد"}</Link>
                <Link href={localizedPath(locale === "fr" ? "ar" : "fr")}>{locale === "fr" ? "العربية" : "Français"}</Link>
              </nav>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const french = locale === "fr";
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="brand" href={localizedPath(locale)}>
              <Image src="/images/logo-complet.jpg" alt="" width={58} height={58} />
              <span className="brand-name">Centre de Dermatologie<small>Laser &amp; Esthétique</small></span>
            </Link>
            <p>{french ? "Un espace d'information et de contact pour le Centre de dermatologie Dr Zanouni à Kénitra." : "مساحة للمعلومات والتواصل مع مركز الدكتور الزنوني للأمراض الجلدية بالقنيطرة."}</p>
          </div>
          <div>
            <h3>{french ? "Explorer" : "استكشف"}</h3>
            <div className="footer-links">
              {navigation[locale].slice(1).map((item) => <Link key={item.href} href={localizedPath(locale, item.href)}>{item.label}</Link>)}
            </div>
          </div>
          <div>
            <h3>{french ? "Nous contacter" : "تواصل معنا"}</h3>
            <div className="footer-links">
              <a href={`tel:${clinic.telephoneInternational}`}>{clinic.telephone}</a>
              <a href={clinic.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
              <a href={clinic.mapsUrl} target="_blank" rel="noreferrer">{french ? "Itinéraire" : "الاتجاهات"}</a>
            </div>
          </div>
          <div>
            <h3>{french ? "Adresse" : "العنوان"}</h3>
            <p>{clinic.address}</p>
            <p>{french ? "Les horaires de consultation sont à confirmer auprès du cabinet." : "يرجى التواصل مع العيادة لتأكيد أوقات العمل."}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {clinic.name}</span>
          <span>{french ? "Informations générales — ne remplacent pas une consultation médicale." : "معلومات عامة لا تغني عن استشارة الطبيب."}</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const french = locale === "fr";
  return (
    <div className={`site-wrap${locale === "ar" ? " rtl" : ""}`} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <SiteHeader locale={locale} />
      <main className="page-main">{children}</main>
      <SiteFooter locale={locale} />
      <nav className="mobile-actions" aria-label={french ? "Actions rapides" : "إجراءات سريعة"}>
        <a href={`tel:${clinic.telephoneInternational}`}><Phone size={19} aria-hidden="true" /><span>{french ? "Appeler" : "اتصال"}</span></a>
        <a href={clinic.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={19} aria-hidden="true" /><span>WhatsApp</span></a>
        <a href={clinic.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={19} aria-hidden="true" /><span>{french ? "Itinéraire" : "الاتجاهات"}</span></a>
        <a href={localizedPath(locale, "rendez-vous")}><CalendarDays size={19} aria-hidden="true" /><span>{french ? "Rendez-vous" : "موعد"}</span></a>
      </nav>
    </div>
  );
}

export function PageHero({ locale, eyebrow, title, description }: { locale: Locale; eyebrow: string; title: string; description: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="breadcrumbs"><Link href={localizedPath(locale)}>{locale === "fr" ? "Accueil" : "الرئيسية"}</Link> <span aria-hidden="true">/</span> {eyebrow}</div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

export function ContactDetails({ locale }: { locale: Locale }) {
  const french = locale === "fr";
  return (
    <div className="contact-lines">
      <div className="contact-line"><Phone size={20} /><div><strong>{french ? "Téléphone" : "الهاتف"}</strong><small><a href={`tel:${clinic.telephoneInternational}`}>{clinic.telephone}</a></small></div></div>
      <div className="contact-line"><MessageCircle size={20} /><div><strong>WhatsApp</strong><small><a href={clinic.whatsappUrl} target="_blank" rel="noreferrer">{french ? "Écrire au cabinet" : "راسل العيادة"}</a></small></div></div>
      <div className="contact-line"><MapPin size={20} /><div><strong>{french ? "Adresse" : "العنوان"}</strong><small>{clinic.address}</small></div></div>
      <a className="text-link" href={clinic.mapsUrl} target="_blank" rel="noreferrer">{french ? "Voir l'itinéraire" : "عرض الاتجاهات"} <ArrowUpRight size={16} /></a>
    </div>
  );
}

