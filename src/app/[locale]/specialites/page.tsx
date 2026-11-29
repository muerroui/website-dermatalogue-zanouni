import { ArrowUpRight, BadgeInfo } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site-shell";
import { SpecialtyContactBanner } from "@/components/specialty-contact-banner";
import { isLocale, localizedPath, pageMetadata, type Locale } from "@/lib/site";
import { specialties } from "@/lib/specialites";
import "./specialites.css";

const specialtyOrder: Record<string, number> = {
  "dermatologie-esthetique-laser": 0,
  "dermatologie-medicale": 1,
  "dermatologie-chirurgicale": 2,
};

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
  const orderedSpecialties = [...specialties].sort(
    (a, b) => (specialtyOrder[a.slug] ?? Infinity) - (specialtyOrder[b.slug] ?? Infinity),
  );

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={fr ? "Nos spécialités" : "تخصصاتنا"}
        title={fr ? "Les domaines de la dermatologie" : "مجالات طب الجلد"}
        description={fr ? "Les domaines ci-dessous donnent un aperçu général. Contactez le cabinet pour vérifier la disponibilité d’un examen ou d’un traitement précis." : "تعرض المجالات التالية معلومات عامة. يرجى التواصل مع العيادة للتأكد من توفر فحص أو علاج محدد."}
      />
      <div className="specialites-page">
      <section className="specialites-catalog">
        <div className="specialites-shell">
          <div className="specialites-catalog-heading">
            <span className="specialites-section-label">{fr ? "Les domaines présentés" : "المجالات المعروضة"}</span>
            <span className="specialites-section-rule" aria-hidden="true" />
          </div>
          <div className="specialites-grid">
            {orderedSpecialties.map(({ slug, title, description, image }, index) => (
              <article className={`specialites-card specialites-card-${index + 1}`} key={slug}>
                <div className="specialites-card-image">
                  <Image src={image} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 34vw" />
                  <span className="specialites-card-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="specialites-card-copy">
                  <h2>{title[locale]}</h2>
                  <p>{description[locale]}</p>
                  <Link href={localizedPath(locale, `specialites/${slug}`)}>
                    <span>{fr ? "Découvrir cette spécialité" : "اكتشفوا هذا التخصص"}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="specialites-editorial">
        <div className="specialites-shell specialites-editorial-grid">
          <div className="specialites-editorial-copy">
            <span className="specialites-section-label">{fr ? "Un accompagnement adapté" : "مواكبة ملائمة"}</span>
            <h2>{fr ? "Chaque situation dermatologique est différente." : "تختلف كل حالة جلدية عن الأخرى."}</h2>
            <p>{fr ? "Les informations disponibles sur ce site sont générales et ne remplacent pas un avis médical personnalisé." : "المعلومات الواردة في هذا الموقع عامة ولا تعوض الاستشارة الطبية الشخصية."}</p>
          </div>
          <aside className="specialites-validation-note">
            <span className="specialites-validation-icon"><BadgeInfo size={22} aria-hidden="true" /></span>
            <p>{fr ? "Les pages de maladies et les prestations détaillées ne seront publiées qu’après validation de leur contenu et de leur disponibilité par le médecin." : "لن يتم نشر صفحات الأمراض والخدمات التفصيلية إلا بعد اعتماد محتواها وتأكيد توفرها من قبل الطبيب."}</p>
          </aside>
        </div>
      </section>

      <SpecialtyContactBanner
        locale={locale}
        title={fr ? "Une question sur une spécialité ?" : "لديكم سؤال حول تخصص؟"}
        description={fr ? "Contactez directement le cabinet pour une information fiable et à jour." : "تواصلوا مباشرة مع العيادة للحصول على معلومات دقيقة ومحدثة."}
        buttonLabel={fr ? "Nous contacter" : "اتصل بنا"}
      />
      </div>
    </>
  );
}
