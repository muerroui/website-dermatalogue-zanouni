import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactDetails, PageHero } from "@/components/site-shell";
import { clinic } from "@/config/clinic";
import { isLocale, localizedPath, pageMetadata, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "fr" ? "Contact" : "اتصل بنا", locale === "fr" ? "Téléphone, WhatsApp, adresse et accès au Centre de dermatologie Dr Zanouni à Kénitra." : "الهاتف وواتساب والعنوان وطرق الوصول إلى مركز الدكتور الزنوني في القنيطرة.", "contact");
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale: Locale = value;
  const fr = locale === "fr";
  return <>
    <PageHero locale={locale} eyebrow={fr ? "Contact" : "اتصل بنا"} title={fr ? "Contactez le cabinet" : "تواصلوا مع العيادة"} description={fr ? "Pour toute question pratique ou demande de rendez-vous, contactez directement le Centre de dermatologie Dr Zanouni." : "للاستفسارات العملية أو طلب موعد، يرجى التواصل مباشرة مع مركز الدكتور الزنوني للأمراض الجلدية."} />
    <section className="section">
      <div className="container contact-grid">
        <div className="contact-card">
          <h2>{fr ? "Nos coordonnées" : "معلومات التواصل"}</h2>
          <ContactDetails locale={locale} />
          <div className="notice" style={{ marginTop: 22 }}>{fr ? "Les horaires de consultation sont à confirmer auprès du cabinet. Les informations disponibles en ligne ne permettent pas de confirmer les horaires d’ouverture physique." : "يرجى تأكيد أوقات الاستشارة مباشرة مع العيادة. لا يمكن تأكيد أوقات العمل من المعلومات المتاحة عبر الإنترنت."}</div>
        </div>
        <div className="map-link" style={{ minHeight: 360 }}>
          <div>
            <MapPin size={42} />
            <strong>{fr ? "Centre de dermatologie Dr Zanouni" : "مركز الدكتور الزنوني للأمراض الجلدية"}</strong>
            <span>{clinic.address}</span>
            <Link className="button button-green" href={clinic.mapsUrl} target="_blank" rel="noreferrer" style={{ marginTop: 22 }}>{fr ? "Ouvrir l’itinéraire" : "افتح الاتجاهات"}</Link>
          </div>
        </div>
      </div>
      <div className="container" style={{ marginTop: 20 }}>
        <div className="info-grid">
          <article className="info-card"><Phone size={23} /><h3>{fr ? "Appeler" : "اتصال"}</h3><p><a href={`tel:${clinic.telephoneInternational}`}>{clinic.telephone}</a></p></article>
          <article className="info-card"><Mail size={23} /><h3>WhatsApp</h3><p><a href={clinic.whatsappUrl} target="_blank" rel="noreferrer">{fr ? "Envoyer un message" : "إرسال رسالة"}</a></p></article>
          <article className="info-card"><MapPin size={23} /><h3>{fr ? "Demander un rendez-vous" : "طلب موعد"}</h3><p><Link href={localizedPath(locale, "rendez-vous")}>{fr ? "Les demandes sont confirmées par le cabinet." : "تؤكد العيادة طلبات المواعيد."}</Link></p></article>
        </div>
      </div>
    </section>
  </>;
}
