import { BadgeInfo, CircleHelp, Search, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site-shell";
import { isLocale, localizedPath, pageMetadata, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "fr" ? "Traitements" : "العلاجات", locale === "fr" ? "Informations sur les traitements : les prestations proposées sont à confirmer auprès du cabinet." : "معلومات عن العلاجات والخدمات التي يجب تأكيدها مع العيادة.", "traitements");
}

export default async function TreatmentsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale: Locale = value;
  const fr = locale === "fr";
  return <>
    <PageHero locale={locale} eyebrow={fr ? "Traitements" : "العلاجات"} title={fr ? "Traitements dermatologiques" : "العلاجات الجلدية"} description={fr ? "Les soins dépendent d’une évaluation médicale et de l’offre réellement disponible au cabinet. Contactez l’équipe pour confirmer une prestation avant de vous déplacer." : "تعتمد الرعاية على التقييم الطبي والخدمات المتوفرة فعلياً في العيادة. يرجى التواصل مع الفريق لتأكيد الخدمة قبل الزيارة."} />
    <section className="section">
      <div className="container">
        <div className="contact-card" style={{ maxWidth: 850, margin: "auto" }}>
          <div className="specialty-icon"><Search size={25} /></div>
          <h2>{fr ? "Catalogue en cours de validation" : "قائمة الخدمات قيد المراجعة"}</h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.75 }}>{fr ? "Aucun traitement individuel n’est listé ici tant que son indication, ses modalités et sa disponibilité n’ont pas été confirmées par le médecin. Cette précaution évite de publier une information inexacte ou de laisser penser qu’un soin est systématiquement adapté." : "لا نعرض علاجات محددة إلى حين تأكيد دواعيها وطريقة إجرائها وتوفرها من قبل الطبيب، لتجنب نشر معلومات غير دقيقة."}</p>
          <div className="notice" style={{ margin: "22px 0" }}><BadgeInfo size={18} style={{ verticalAlign: "middle", marginRight: 7 }} />{fr ? "Les informations du site sont générales et ne remplacent pas une consultation ni un avis médical personnalisé." : "معلومات الموقع عامة ولا تعوض الاستشارة الطبية."}</div>
          <Link className="button button-green" href={localizedPath(locale, "rendez-vous")}><CircleHelp size={17} />{fr ? "Demander une information" : "طلب معلومات"}</Link>
        </div>
      </div>
    </section>
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container green-banner">
        <div><h2>{fr ? "La disponibilité d’un soin ?" : "هل العلاج متوفر؟"}</h2><p>{fr ? "Elle peut être confirmée directement par le cabinet." : "يمكن التأكد من توفره مباشرة من العيادة."}</p></div>
        <Link className="button button-primary" href={localizedPath(locale, "contact")}><ShieldCheck size={17} />{fr ? "Contacter le cabinet" : "تواصل مع العيادة"}</Link>
      </div>
    </section>
  </>;
}
