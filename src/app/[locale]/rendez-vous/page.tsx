import { CalendarDays, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site-shell";
import { clinic } from "@/config/clinic";
import { isLocale, pageMetadata, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "fr" ? "Prendre rendez-vous" : "طلب موعد", locale === "fr" ? "Contactez le cabinet par téléphone ou WhatsApp pour demander un rendez-vous à Kénitra." : "تواصلوا مع العيادة عبر الهاتف أو واتساب لطلب موعد في القنيطرة.", "rendez-vous");
}

export default async function AppointmentPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale: Locale = value;
  const fr = locale === "fr";
  const message = fr
    ? "Bonjour, je souhaite demander un rendez-vous au Centre de dermatologie Dr Zanouni. Merci de me confirmer les disponibilités."
    : "مرحباً، أرغب في طلب موعد لدى مركز الدكتور الزنوني للأمراض الجلدية. يرجى تأكيد المواعيد المتاحة.";
  const whatsappHref = `${clinic.whatsappUrl}?text=${encodeURIComponent(message)}`;
  return <>
    <PageHero locale={locale} eyebrow={fr ? "Rendez-vous" : "موعد"} title={fr ? "Demander un rendez-vous" : "طلب موعد"} description={fr ? "Contactez le cabinet par téléphone ou WhatsApp. Le rendez-vous n’est confirmé qu’après réponse de l’équipe." : "تواصلوا مع العيادة عبر الهاتف أو واتساب. لا يتم تأكيد الموعد إلا بعد رد فريق العيادة."} />
    <section className="section">
      <div className="container">
        <div className="contact-card" style={{ maxWidth: 760, margin: "auto" }}>
          <div className="specialty-icon"><CalendarDays size={25} /></div>
          <h2 style={{ color: "var(--green-deep)" }}>{fr ? "Choisissez votre moyen de contact" : "اختاروا وسيلة التواصل"}</h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>{fr ? "Aucun formulaire n’est envoyé depuis ce site. Pour éviter toute fausse confirmation et ne pas collecter de données personnelles ou médicales, votre demande passe directement par téléphone ou WhatsApp." : "لا يتم إرسال أي نموذج من هذا الموقع. لتجنب التأكيد الخاطئ وعدم جمع بيانات شخصية أو طبية، يتم التواصل مباشرة عبر الهاتف أو واتساب."}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, margin: "24px 0" }}>
            <a className="button button-green" href={`tel:${clinic.telephoneInternational}`}><Phone size={17} />{fr ? "Appeler le cabinet" : "اتصل بالعيادة"}</a>
            <a className="button button-primary" href={whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={17} />WhatsApp</a>
          </div>
          <div className="notice"><ShieldCheck size={18} style={{ verticalAlign: "middle", marginRight: 7 }} />{fr ? "Merci de ne pas transmettre d’informations médicales sensibles par un canal non sécurisé. Le cabinet confirmera séparément la disponibilité et l’horaire du rendez-vous." : "يرجى عدم إرسال معلومات طبية حساسة عبر قناة غير آمنة. ستؤكد العيادة توفر الموعد ووقته بشكل منفصل."}</div>
        </div>
      </div>
    </section>
  </>;
}
