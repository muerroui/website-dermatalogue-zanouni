import Image from "next/image";
import Link from "next/link";
import { BookOpen, CalendarDays, ChevronRight, Home, LayoutGrid, MapPin, Phone, MessageCircle, ArrowUpRight, Mail, Heart } from "lucide-react";
import { clinic } from "@/config/clinic";
import { localizedPath, navigation, type Locale } from "@/lib/site";
import { MobileNavigation } from "@/components/mobile-navigation";

export function SiteHeader({ locale }: { locale: Locale }) {
  const labels = navigation[locale];
  const booking = localizedPath(locale, "rendez-vous");
  return (
    <>
      <div className="topline">
        <div className="topline-inner">
          <a className="topline-location" href={clinic.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16} aria-hidden="true" />{locale === "fr" ? `${clinic.city}, ${clinic.country}` : "القنيطرة، المغرب"}</a>
          <div className="topline-contact">
            <a href={`tel:${clinic.telephoneInternational}`}><Phone size={15} aria-hidden="true" /><span dir="ltr">{clinic.telephone}</span></a>
            <span className="topline-divider" aria-hidden="true" />
            <a className="topline-whatsapp" href={clinic.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={15} aria-hidden="true" />WhatsApp</a>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="nav-inner">
          <Link className="brand" href={localizedPath(locale)} aria-label={clinic.name}>
            <Image src="/images/embleme.webp" alt="" width={65} height={70} priority />
            <span className="brand-name" lang="fr" dir="ltr">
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
            <Link className="button button-primary button-small header-booking" href={booking} aria-label={locale === "fr" ? "Prendre rendez-vous" : "طلب موعد"}>
              <CalendarDays size={16} aria-hidden="true" />
              <span className="header-booking-full">{locale === "fr" ? "Prendre rendez-vous" : "طلب موعد"}</span>
              <span className="header-booking-short" aria-hidden="true">{locale === "fr" ? "RDV" : "موعد"}</span>
            </Link>
            <MobileNavigation locale={locale} />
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
          <div className="footer-brand">
            <Link className="brand" href={localizedPath(locale)}>
              <Image className="footer-logo-gold" src="/images/embleme-footer-dore.webp" alt="" width={523} height={565} sizes="76px" />
              <span className="brand-name">Centre de Dermatologie<small>Laser &amp; Esthétique</small><span className="footer-doctor"><span className="footer-doctor-dash">— </span>Dr. Zanouni</span></span>
            </Link>
            <Link className="footer-mobile-booking" href={localizedPath(locale, "rendez-vous")} aria-label={french ? "Prendre rendez-vous" : "طلب موعد"}>
              <CalendarDays size={18} aria-hidden="true" />
              <span>{french ? "Prendre RDV" : "طلب موعد"}</span>
              <ChevronRight size={17} aria-hidden="true" />
            </Link>
            <p className="footer-description">{french ? "Un espace d'information et de contact pour le Centre de dermatologie Dr Zanouni à Kénitra." : "مساحة للمعلومات والتواصل مع مركز الدكتور الزنوني للأمراض الجلدية بالقنيطرة."}</p>
            <p className="footer-tagline">{french ? "Votre peau, notre expertise" : "بشرتكم، خبرتنا"}</p>
          </div>
          <div className="footer-navigation">
            <h3>{french ? "Navigation" : "التنقل"}</h3>
            <div className="footer-links">
              <Link className="footer-home-link" href={localizedPath(locale)}>{french ? "Accueil" : "الرئيسية"}</Link>
              {navigation[locale].slice(1).map((item) => (
                <Link
                  className={item.href === "traitements" || item.href === "cabinet" ? "footer-extra-link" : item.href === "conseils" ? "footer-advice-link" : undefined}
                  key={item.href}
                  href={localizedPath(locale, item.href)}
                >
                  {item.href === "conseils" ? (
                    <>
                      <span className="footer-link-desktop">{item.label}</span>
                      <span className="footer-link-mobile">{french ? "Conseils" : "نصائح"}</span>
                    </>
                  ) : item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="footer-contact">
            <h3>{french ? "Nous contacter" : "تواصل معنا"}</h3>
            <div className="footer-links">
              <a className="footer-city-link" href={clinic.mapsUrl} target="_blank" rel="noreferrer" title={clinic.address}><MapPin size={16} aria-hidden="true" />{french ? `${clinic.city}, ${clinic.country}` : "القنيطرة، المغرب"}</a>
              <a href={`tel:${clinic.telephoneInternational}`}><Phone className="footer-contact-icon" size={16} aria-hidden="true" /><span dir="ltr">{clinic.telephone}</span></a>
              <a className="footer-whatsapp-link" href={clinic.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle className="footer-contact-icon" size={16} aria-hidden="true" /><span className="footer-whatsapp-label">WhatsApp</span><span className="footer-whatsapp-number" dir="ltr">{clinic.whatsapp}</span></a>
              <a className="footer-email-link" href={`mailto:${clinic.email}`}><Mail size={16} aria-hidden="true" /><span dir="ltr">{clinic.email}</span></a>
              <a className="footer-directions-link" href={clinic.mapsUrl} target="_blank" rel="noreferrer"><MapPin className="footer-contact-icon" size={16} aria-hidden="true" />{french ? "Itinéraire" : "الاتجاهات"}</a>
            </div>
          </div>
          <div className="footer-address">
            <h3>{french ? "Adresse" : "العنوان"}</h3>
            <p>{clinic.address}</p>
            <p>{french ? "Les horaires de consultation sont à confirmer auprès du cabinet." : "يرجى التواصل مع العيادة لتأكيد أوقات العمل."}</p>
          </div>
          <div className="footer-social">
            <h3>{french ? "Suivez-nous" : "تابعونا"}</h3>
            <div className="footer-social-links">
              <a href={clinic.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 21v-8h3l.4-3H14V8.2c0-.9.3-1.5 1.6-1.5h1.9V4.1C17 4 16.3 4 15.4 4c-2.1 0-3.6 1.3-3.6 3.8V10H9v3h2.8v8z" /></svg></a>
              <a href={clinic.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg></a>
              <a href={clinic.youtubeUrl} target="_blank" rel="noreferrer" aria-label="YouTube"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 7.5c-.2-1.1-.9-1.8-2-2C17.3 5.2 14.6 5 12 5s-5.3.2-7 .5c-1.1.2-1.8.9-2 2-.3 1.4-.3 3-.3 4.5s0 3.1.3 4.5c.2 1.1.9 1.8 2 2 1.7.3 4.4.5 7 .5s5.3-.2 7-.5c1.1-.2 1.8-.9 2-2 .3-1.4.3-3 .3-4.5s0-3.1-.3-4.5ZM10 15.4V8.6l5.5 3.4z" /></svg></a>
            </div>
          </div>
          <div className="footer-map">
            <div className="footer-map-fallback" aria-hidden="true">
              <MapPin size={28} />
              <strong>{french ? "Kénitra, Maroc" : "القنيطرة، المغرب"}</strong>
            </div>
            <iframe src={clinic.mapsEmbedUrl} title={french ? "Localisation du cabinet sur Google Maps" : "موقع العيادة على خرائط Google"} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a href={clinic.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={15} aria-hidden="true" />{french ? "Voir sur Google Maps" : "عرض على Google Maps"} <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {clinic.name}<span className="footer-rights-mobile">{french ? ". Tous droits réservés." : ". جميع الحقوق محفوظة."}</span></span>
          <span className="footer-disclaimer">{french ? "Informations générales — ne remplacent pas une consultation médicale." : "معلومات عامة لا تغني عن استشارة الطبيب."}</span>
          <span className="footer-care">{french ? "Prenez soin de votre peau" : "اعتنوا ببشرتكم"} <Heart size={16} aria-hidden="true" /></span>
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
      <nav className="mobile-home-actions" aria-label={french ? "Navigation mobile" : "التنقل عبر الهاتف"}>
        <Link className="mobile-action-home" href={localizedPath(locale)}><Home size={28} aria-hidden="true" /><span>{french ? "Accueil" : "الرئيسية"}</span></Link>
        <Link href={localizedPath(locale, "specialites")}><LayoutGrid size={28} aria-hidden="true" /><span>{french ? "Services" : "التخصصات"}</span></Link>
        <Link href={localizedPath(locale, "conseils")}><BookOpen size={28} aria-hidden="true" /><span>{french ? "Conseils" : "نصائح"}</span></Link>
        <Link href={localizedPath(locale, "contact")}><Phone size={28} aria-hidden="true" /><span>{french ? "Contact" : "اتصل بنا"}</span></Link>
        <Link href={localizedPath(locale, "rendez-vous")}><CalendarDays size={28} aria-hidden="true" /><span>{french ? "RDV" : "موعد"}</span></Link>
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

