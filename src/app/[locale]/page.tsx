import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight, CalendarDays, ChevronRight, CircleDot, Flower2, HeartHandshake, Leaf,
  Layers, MessageCircleMore, Scissors, Send, ShieldCheck, ShieldPlus, Sparkles, Stethoscope, UserRound, Waves,
} from "lucide-react";
import { clinic } from "@/config/clinic";
import { adviceArticles } from "@/lib/advice";
import { isLocale, localizedPath, pageMetadata } from "@/lib/site";
import { HomeReviews } from "@/components/home-reviews";
import { HomeDocumentLanguage } from "@/components/home-document-language";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(
    locale,
    locale === "fr" ? "Dermatologue à Kénitra" : "طبيب جلدية في القنيطرة",
    locale === "fr"
      ? "Dermatologie médicale, chirurgicale et esthétique à Kénitra. Découvrez le cabinet du Dr Zanouni et contactez-nous pour un rendez-vous."
      : "طب الجلد الطبي والجراحي والتجميلي في القنيطرة. تعرّفوا على عيادة الدكتور الزنوني وتواصلوا معنا لطلب موعد.",
  );
}

const specialties = [
  {
    slug: "dermatologie-medicale",
    title: "Dermatologie médicale",
    arabic: "الأمراض الجلدية",
    description: "Acné, eczéma, taches pigmentaires et troubles des cheveux, du cuir chevelu ou des ongles.",
    descriptionAr: "حب الشباب والأكزيما والتصبغات ومشكلات الشعر وفروة الرأس والأظافر.",
    image: "/images/accueil-dermatologie-medicale-hd.webp",
    icon: Stethoscope,
    className: "medical",
    linkFr: "Découvrir la dermatologie médicale",
    linkAr: "اكتشفوا طب الجلد الطبي",
  },
  {
    slug: "dermatologie-chirurgicale",
    title: "Dermatologie chirurgicale",
    arabic: "جراحة الجلد",
    description: "Évaluation des lésions cutanées et des options chirurgicales adaptées après examen médical.",
    descriptionAr: "تقييم الآفات الجلدية وتحديد الحاجة إلى تدخل جراحي بعد الفحص الطبي.",
    image: "/images/accueil-dermatologie-chirurgicale-hd.webp",
    icon: Scissors,
    className: "surgical",
    linkFr: "Découvrir la dermatologie chirurgicale",
    linkAr: "اكتشفوا جراحة الجلد",
  },
  {
    slug: "dermatologie-esthetique-laser",
    title: "Dermatologie esthétique et laser",
    arabic: "طب الجلد والعلاجات بالليزر",
    description: "Approches esthétiques et laser pour les préoccupations cutanées, selon l’évaluation médicale.",
    descriptionAr: "تقنيات علاجية، منها الليزر، للعناية بمشكلات البشرة وفق تقييم الطبيب.",
    image: "/images/accueil-dermatologie-laser-net.webp",
    icon: Sparkles,
    className: "laser",
    linkFr: "Découvrir la dermatologie esthétique et laser",
    linkAr: "اكتشفوا علاجات الجلد والليزر",
  },
];

const conditions = [
  { fr: "Acné et cicatrices", ar: "حب الشباب والندبات", detail: "Acné, cicatrices et imperfections cutanées.", detailAr: "حب الشباب وآثاره والندبات الجلدية", image: "/images/affection-acne-macro.webp", icon: CircleDot },
  { fr: "Eczéma et autres dermatites", ar: "الإكزيما والتهابات الجلد الأخرى", detail: "Eczéma, dermatites et irritations cutanées.", detailAr: "الجفاف وتهيج البشرة", image: "/images/affection-eczema-macro.webp", icon: Layers },
  { fr: "Taches et pigmentation", ar: "البقع والتصبغات", detail: "Taches brunes et troubles de la pigmentation.", detailAr: "البقع وتغير لون البشرة", image: "/images/affection-pigmentation-macro.webp", icon: Sparkles },
  { fr: "Cheveux et cuir chevelu", ar: "الشعر وفروة الرأس", detail: "Chute de cheveux et soins du cuir chevelu.", detailAr: "تساقط الشعر والعناية بفروة الرأس", image: "/images/affection-cheveux-macro.webp", icon: Waves },
  { fr: "Lésions cutanées", ar: "الآفات الجلدية", detail: "Grains de beauté et lésions cutanées.", detailAr: "الشامات والآفات الجلدية", image: "/images/affection-lesions-macro.webp", icon: ShieldPlus },
  { fr: "Rosacée et maladies inflammatoires", ar: "الوردية والأمراض الجلدية الالتهابية", detail: "Rougeurs et inflammations de la peau.", detailAr: "الاحمرار والالتهابات", image: "/images/affection-inflammation-macro.webp", icon: Flower2 },
];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const fr = locale === "fr";
  const clinicSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${clinic.website}/#clinic`,
    name: clinic.name,
    url: clinic.website,
    telephone: clinic.telephoneInternational,
    medicalSpecialty: "Dermatology",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bureau N° 4, Immeuble Al Masjid, Avenue Imam Ali",
      addressLocality: "Kénitra",
      postalCode: "14012",
      addressCountry: "MA",
    },
  };
  const benefits = [
    { icon: ShieldCheck, title: fr ? "Dermatologie" : "طب الجلد", detail: fr ? "à Kénitra" : "في القنيطرة" },
    { icon: Layers, title: fr ? "Domaines" : "مجالات", detail: fr ? "de spécialité" : "التخصص" },
    { icon: UserRound, title: fr ? "Contact" : "تواصل", detail: fr ? "avec le cabinet" : "مع العيادة" },
    { icon: HeartHandshake, title: fr ? "Rendez-vous" : "المواعيد", detail: fr ? "à confirmer" : "بعد التأكيد" },
  ];

  return (
    <div className="home-page">
      <HomeDocumentLanguage locale={locale} />
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(locale)};document.documentElement.dir=${JSON.stringify(fr ? "ltr" : "rtl")};` }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema).replace(/</g, "\\u003c") }} />
      {/* MOBILE-OPTIMIZED HERO SECTION */}
      <section className="home-hero">
        <div className="home-hero-art">
          <picture>
            {/* Mobile: square reception photo centered on the real clinic logo, cropped into a circle */}
            <source media="(max-width: 768px)" srcSet="/images/accueil-reception-mobile-hero.png" />
            {/* Desktop: premium reception photo */}
            <Image src="/images/accueil-reception-premium-hd.png" alt="" fill priority sizes="(max-width: 768px) 100vw, 56vw" />
          </picture>
          <span className="home-hero-art-note">{fr ? "Image du cabinet" : "صورة العيادة"}</span>
        </div>
        <div className="container home-hero-inner">
          <div className="home-hero-copy">
            <span className="eyebrow">{fr ? "Votre peau, notre expertise" : "العناية ببشرتكم"}</span>
            <h1>
              {fr ? <>Centre de <br />Dermatologie <em>Laser <span className="amp">&amp;</span> Esthétique</em></> : <>مركز طب الجلد <br />والليزر <em>والتجميل</em></>}
            </h1>
            <p className="home-location">{fr ? "Dr. Zanouni · Dermatologue à Kénitra" : "الدكتور الزنوني · طبيب جلدية بالقنيطرة"}</p>
            <p className="home-lead">{fr
              ? "Bienvenue au Centre de dermatologie Dr Zanouni. Découvrez les domaines de la dermatologie et contactez le cabinet pour préparer votre visite."
              : "مرحباً بكم في مركز الدكتور الزنوني للأمراض الجلدية. اكتشفوا مجالات طب الجلد وتواصلوا مع العيادة للتحضير لزيارتكم."}</p>
            <div className="home-hero-actions">
              <Link className="button button-green" href={localizedPath(locale, "rendez-vous")}><CalendarDays size={18} aria-hidden="true" /><span className="booking-label-desktop">{fr ? "Prendre un rendez-vous" : "طلب موعد"}</span><span className="booking-label-mobile">{fr ? "Rendez-vous via WhatsApp" : "طلب موعد عبر واتساب"}</span></Link>
              <Link className="button button-outline" href={localizedPath(locale, "cabinet")}>{fr ? "Découvrir le Centre" : "اكتشف العيادة"}<ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container home-benefits" aria-label={fr ? "Informations pratiques" : "معلومات عملية"}>
        {benefits.map(({ icon: Icon, title, detail }) => (
          <div className="home-benefit" key={title}>
            <Icon size={34} strokeWidth={1.6} aria-hidden="true" />
            <span>{title}<br />{detail}</span>
          </div>
        ))}
      </section>

      <section className="container home-specialties" aria-label={fr ? "Nos spécialités" : "تخصصاتنا"}>
        {specialties.map(({ slug, title, arabic, description, descriptionAr, image, icon: Icon, className, linkFr, linkAr }) => (
          <article className={`home-specialty ${className}`} key={slug}>
            <Image className="home-specialty-art" src={image} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" />
            <div className="home-specialty-content">
              <span className="home-specialty-icon"><Icon size={30} strokeWidth={1.7} aria-hidden="true" /></span>
              <h2>{fr ? title : arabic}</h2>
              <p>{fr ? description : descriptionAr}</p>
              <Link className="text-link" href={localizedPath(locale, `specialites/${slug}`)}>{fr ? linkFr : linkAr} <ArrowRight size={19} aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </section>

      <section className="home-conditions">
        <div className="container home-conditions-inner">
          <div className="home-conditions-heading">
            <h2 className="home-section-title">{fr ? "Les principales affections dermatologiques" : "أبرز الحالات الجلدية"}</h2>
            <p>{fr ? "Découvrez les grandes thématiques de la dermatologie." : "اكتشفوا أهم مواضيع طب الجلد."}</p>
          </div>
          <div className="home-conditions-layout">
            <Link
              className="home-conditions-feature"
              href={localizedPath(locale, "cabinet")}
              aria-label={fr ? "Découvrir notre approche dermatologique" : "اكتشفوا نهجنا في طب الجلد"}
            >
              <span className="home-conditions-feature-icon"><ShieldCheck size={23} strokeWidth={1.6} aria-hidden="true" /></span>
              <Image src="/images/expertise-dermatologie-3d.webp" alt="" width={1024} height={1536} sizes="(max-width: 700px) 100vw, 30vw" />
              <div className="home-conditions-feature-content">
                <h3>{fr ? "Une équipe à l’écoute de votre peau" : "الخبرة في طب الجلد في خدمتكم"}</h3>
                <p>{fr ? "Découvrez les domaines de la dermatologie et contactez le cabinet pour en savoir plus." : "اكتشفوا مجالات طب الجلد وتواصلوا مع العيادة لمعرفة المزيد."}</p>
                <p className="home-conditions-feature-tagline">{fr ? "Soins de qualité, cadre moderne." : "رعاية جيدة في أجواء عصرية."}</p>
                <span className="button">{fr ? "Découvrir notre approche" : "اكتشفوا العيادة"} <ArrowRight size={17} aria-hidden="true" /></span>
              </div>
              <span className="home-conditions-feature-ornament" aria-hidden="true"><Leaf size={48} strokeWidth={1} /></span>
            </Link>
            <div className="home-conditions-grid">
              {conditions.map(({ fr: title, ar, detail, detailAr, image, icon: Icon }) => (
                <article className="home-condition" key={title}>
                  <Image src={image} alt="" width={1600} height={900} sizes="(max-width: 700px) 50vw, (max-width: 1000px) 33vw, 25vw" />
                  <div className="home-condition-body">
                    <span className="home-condition-icon"><Icon size={28} strokeWidth={1.6} aria-hidden="true" /></span>
                    <h3>{fr ? title : ar}</h3>
                    <p>{fr ? detail : detailAr}</p>
                    <Link href={localizedPath(locale, "specialites")} aria-label={fr ? `Découvrir les spécialités : ${title}` : `اكتشف التخصصات: ${ar}`}>
                      {fr ? "En savoir plus" : "اكتشف المزيد"} <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-trust">
        <div className="container home-trust-inner">
          <div className="home-trust-heading">
            <h2 className="home-section-title">{fr ? "Votre confiance, notre priorité" : "ثقتكم أولويتنا"}</h2>
            <p>{fr ? "Vos retours sont au cœur de notre démarche." : "آراؤكم في قلب اهتمامنا."}</p>
          </div>
          <div className="home-trust-content">
            <div className="home-trust-rating">
              <Image src="/images/google-g.png" width={256} height={256} alt="" />
              <span className="home-trust-stars" aria-hidden="true">★★★★★</span>
              <strong dir="ltr">5<span>/5</span></strong>
              <span>{fr ? "Note moyenne Google" : "المعدل على Google"}</span>
            </div>
            <HomeReviews locale={locale} />
          </div>
        </div>
      </section>

      <div className="home-advice-closing">
        <section className="home-advice">
          <div className="container">
            <div className="home-advice-heading">
              <h2 className="home-section-title">{fr ? "Nos conseils dermatologiques" : "نصائحنا في طب الجلد"}</h2>
              <p className="home-section-intro">{fr ? "Informations et conseils pour prendre soin de votre peau et de vos cheveux." : "معلومات ونصائح للعناية بالبشرة والشعر."}</p>
              <span className="home-advice-heading-ornament" aria-hidden="true" />
            </div>
            <div className="home-advice-grid">
              {adviceArticles.map((article) => (
                <article className="home-advice-card" key={article.slug}>
                  <div className="home-advice-art">
                    <Image src={article.image} alt="" width={1536} height={1024} sizes="(max-width: 700px) 40vw, (max-width: 900px) 50vw, 25vw" />
                  </div>
                  <div className="home-advice-card-body">
                    <span className="home-advice-category">{article.category[locale]}</span>
                    <h3>{article.title[locale]}</h3>
                    <p>{article.excerpt[locale]}</p>
                    <Link className="home-advice-card-link" href={localizedPath(locale, `conseils/${article.slug}`)}>
                      {fr ? "Lire le conseil" : "اقرؤوا النصيحة"}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                  <Link
                    className="home-advice-card-open"
                    href={localizedPath(locale, `conseils/${article.slug}`)}
                    aria-label={fr ? `Lire le conseil : ${article.title.fr}` : `اقرؤوا النصيحة: ${article.title.ar}`}
                  >
                    <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </article>
              ))}
              <div className="home-advice-more">
                <Link href={localizedPath(locale, "conseils")}>{fr ? "Découvrir nos conseils" : "اكتشفوا نصائحنا"} <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
              <div className="home-advice-question">
                <MessageCircleMore size={46} strokeWidth={1.6} aria-hidden="true" />
                <h3>{fr ? "Une question ?" : "لديكم سؤال؟"}</h3>
                <p className="home-advice-question-description">{fr ? "Contactez directement notre cabinet pour toute question pratique." : "تواصلوا مباشرة مع العيادة لأي استفسار عملي."}</p>
                <p className="home-advice-question-description-mobile">{fr ? "Contactez directement notre cabinet." : "تواصلوا مباشرة مع عيادتنا."}</p>
                <Link className="home-advice-contact-link" href={localizedPath(locale, "contact")}><Send size={14} aria-hidden="true" />{fr ? "Nous contacter" : "تواصلوا معنا"} <ArrowRight className="home-advice-arrow" size={14} aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="home-closing">
          <div className="container">
            <div className="home-cta">
              <span className="home-cta-icon"><CalendarDays size={30} strokeWidth={1.5} aria-hidden="true" /></span>
              <div>
                <h2>{fr ? "Prenez rendez-vous dès aujourd’hui" : "اطلبوا موعداً اليوم"}</h2>
                <p>{fr ? "Contactez le cabinet pour connaître les disponibilités. Votre rendez-vous sera confirmé par l’équipe." : "تواصلوا مع العيادة لمعرفة المواعيد المتاحة. سيؤكد الفريق موعدكم."}</p>
              </div>
              <Link className="button button-primary" href={localizedPath(locale, "rendez-vous")}>{fr ? "Prendre un rendez-vous" : "طلب موعد"} <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
