import { BadgeInfo, Scissors, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site-shell";
import { isLocale, localizedPath, pageMetadata, type Locale } from "@/lib/site";
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "fr" ? "Spécialités" : "التخصصات", locale === "fr" ? "Les domaines de la dermatologie présentés par le Centre Dr Zanouni à Kénitra." : "مجالات طب الجلد في مركز الدكتور الزنوني بالقنيطرة.", "specialites");
}

export default async function SpecialitesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale: Locale = value;
  const fr = locale === "fr";
  const fields = fr ? [
    { title: "Dermatologie médicale", icon: Stethoscope, text: "Informations autour des affections dermatologiques et de la santé de la peau, des cheveux et des ongles.", color: "blue" },
    { title: "Dermatologie chirurgicale", icon: Scissors, text: "Informations générales sur le champ de la dermatologie chirurgicale. Les actes disponibles doivent être confirmés auprès du cabinet.", color: "green" },
    { title: "Dermatologie esthétique & laser", icon: Sparkles, text: "Informations générales sur la dermatologie esthétique et le laser. Les traitements effectivement proposés sont à confirmer.", color: "purple" },
  ] : [
    { title: "الأمراض الجلدية", icon: Stethoscope, text: "معلومات حول صحة الجلد والشعر والأظافر.", color: "blue" },
    { title: "جراحة الجلد", icon: Scissors, text: "معلومات عامة عن مجال جراحة الجلد. يرجى تأكيد الخدمات المتاحة مع العيادة.", color: "green" },
    { title: "الجلدية التجميلية والليزر", icon: Sparkles, text: "معلومات عامة حول الجلدية التجميلية والليزر. يرجى تأكيد العلاجات المتوفرة.", color: "purple" },
  ];
  return <>
    <PageHero locale={locale} eyebrow={fr ? "Nos spécialités" : "تخصصاتنا"} title={fr ? "Les domaines de la dermatologie" : "مجالات طب الجلد"} description={fr ? "Les domaines ci-dessous donnent un aperçu général. Contactez le cabinet pour vérifier la disponibilité d’un examen ou d’un traitement précis." : "تعرض المجالات التالية معلومات عامة. يرجى التواصل مع العيادة للتأكد من توفر فحص أو علاج محدد."} />
    <section className="section">
      <div className="container">
        <div className="specialty-grid">
          {fields.map(({ title, icon: Icon, text, color }) => <article className={`specialty-card ${color}`} key={title}>
            <div className="specialty-icon"><Icon size={25} /></div><h3>{title}</h3><p>{text}</p>
            <Link className="text-link" href={localizedPath(locale, "rendez-vous")}>{fr ? "Contacter le cabinet" : "تواصل مع العيادة"}</Link>
          </article>)}
        </div>
        <div className="notice" style={{ marginTop: 24 }}><BadgeInfo size={18} style={{ verticalAlign: "middle", marginRight: 7 }} />{fr ? "Les pages de maladies et les prestations détaillées ne seront publiées qu’après validation de leur contenu et de leur disponibilité par le médecin." : "لن يتم نشر صفحات الأمراض والخدمات التفصيلية إلا بعد اعتماد محتواها وتأكيد توفرها من قبل الطبيب."}</div>
      </div>
    </section>
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container green-banner">
        <div><h2>{fr ? "Une question sur une spécialité ?" : "لديكم سؤال حول تخصص؟"}</h2><p>{fr ? "Contactez directement le cabinet pour une information fiable et à jour." : "تواصلوا مباشرة مع العيادة للحصول على معلومات دقيقة ومحدثة."}</p></div>
        <Link className="button button-primary" href={localizedPath(locale, "contact")}><ShieldCheck size={17} />{fr ? "Nous contacter" : "اتصل بنا"}</Link>
      </div>
    </section>
  </>;
}
