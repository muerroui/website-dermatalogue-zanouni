import Image from "next/image";
import { BadgeCheck, Heart, MapPin, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site-shell";
import { isLocale, pageMetadata, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "fr" ? "Le cabinet" : "العيادة", locale === "fr" ? "Découvrir le Centre de dermatologie Dr Zanouni et préparer votre venue à Kénitra." : "تعرفوا على مركز الدكتور الزنوني للأمراض الجلدية في القنيطرة.", "cabinet");
}

export default async function CabinetPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale: Locale = value;
  const fr = locale === "fr";
  return <>
    <PageHero locale={locale} eyebrow={fr ? "Le cabinet" : "العيادة"} title={fr ? "Le Centre de dermatologie Dr Zanouni" : "مركز الدكتور الزنوني للأمراض الجلدية"} description={fr ? "Retrouvez les informations utiles pour contacter le cabinet et préparer votre visite à Kénitra." : "معلومات مفيدة للتواصل مع العيادة والاستعداد لزيارتها في القنيطرة."} />
    <section className="section">
      <div className="container split-panel">
        <div className="split-image">
          <Image src="/images/cabinet-reception-photographique.webp" alt={fr ? "Visuel retravaillé de l'espace d'accueil" : "صورة معدلة لمنطقة الاستقبال"} fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectFit: "cover" }} />
        </div>
        <div className="split-copy">
          <span className="eyebrow">{fr ? "Bienvenue" : "مرحباً بكم"}</span>
          <h2>{fr ? "Un cabinet à Kénitra" : "عيادة في القنيطرة"}</h2>
          <p>{fr ? "Le Centre de dermatologie Dr Zanouni reçoit les demandes par téléphone et WhatsApp. Les horaires, les équipements disponibles et les modalités de consultation sont à confirmer directement auprès du cabinet." : "يستقبل مركز الدكتور الزنوني للأمراض الجلدية الاستفسارات عبر الهاتف وواتساب. يرجى تأكيد أوقات العمل والتجهيزات وإجراءات الاستشارة مباشرة مع العيادة."}</p>
          <ul className="feature-list">
            <li><MapPin size={19} />{fr ? "Adresse et accès indiqués sur la page Contact" : "العنوان وطرق الوصول في صفحة التواصل"}</li>
            <li><Heart size={19} />{fr ? "Informations pratiques avant votre déplacement" : "معلومات عملية قبل الزيارة"}</li>
            <li><ShieldCheck size={19} />{fr ? "Pour toute question sur les consultations ou les équipements, contactez le cabinet." : "للاستفسار عن الاستشارات أو التجهيزات، يرجى التواصل مع العيادة."}</li>
          </ul>
        </div>
      </div>
    </section>
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-heading"><span className="eyebrow">{fr ? "Galerie" : "معرض الصور"}</span><h2>{fr ? "Quelques visuels du cabinet" : "صور من العيادة"}</h2><p>{fr ? "Visuels retravaillés à partir des images transmises ; leur correspondance avec l’état actuel des lieux reste à confirmer." : "صور معدلة انطلاقاً من الصور المقدمة، ويجب تأكيد مطابقتها للحالة الحالية للعيادة."}</p></div>
        <div className="specialty-grid">
          {[
            ["cabinet-accueil-photographique.webp", fr ? "Visuel retravaillé de l'espace d'accueil" : "صورة معدلة لمنطقة الاستقبال"],
            ["cabinet-vitrage-photographique.webp", fr ? "Visuel retravaillé du vitrage d'accueil" : "صورة معدلة للواجهة الزجاجية"],
            ["cabinet-porte-photographique.webp", fr ? "Porte intérieure — visuel de présentation retravaillé" : "باب داخلي — صورة توضيحية معدلة"],
          ].map(([src, alt]) => <figure key={src} style={{ margin: 0, position: "relative", height: 245, borderRadius: 18, overflow: "hidden", background: "#eee" }}>
            <Image src={`/images/${src}`} alt={alt} fill sizes="(max-width: 760px) 100vw, 33vw" style={{ objectFit: "cover" }} />
          </figure>)}
        </div>
        <p style={{ color: "var(--muted)", fontSize: ".8rem", marginTop: 12 }}><BadgeCheck size={15} style={{ verticalAlign: "middle", marginRight: 5 }} />{fr ? "Images générées à partir des visuels fournis par le cabinet. Les détails illustratifs sont à vérifier avant toute communication comme équipement ou service disponible." : "صور مُنشأة انطلاقاً من الصور المقدمة من العيادة. يجب التحقق من التفاصيل قبل تقديمها كخدمات أو تجهيزات متاحة."}</p>
      </div>
    </section>
  </>;
}
