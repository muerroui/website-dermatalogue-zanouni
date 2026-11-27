import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight, CalendarDays, CircleDot, HeartHandshake, Hexagon,
  Layers, MapPin, Ribbon, Scissors, ShieldCheck, Sparkles, Stethoscope,
  Sun, Syringe, UserRound, Waves,
} from "lucide-react";
import { clinic } from "@/config/clinic";
import { isLocale, localizedPath, pageMetadata } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(
    locale,
    locale === "fr" ? "Dermatologue à Kénitra" : "طبيب جلدية في القنيطرة",
    locale === "fr"
      ? "Coordonnées, accès et informations du Centre de dermatologie Dr Zanouni à Kénitra. Contactez le cabinet pour toute demande de rendez-vous."
      : "معلومات التواصل والعنوان لمركز الدكتور الزنوني للأمراض الجلدية في القنيطرة.",
  );
}

const specialties = [
  {
    title: "Dermatologie médicale",
    arabic: "الأمراض الجلدية",
    description: "Informations sur les affections de la peau, des cheveux et des ongles.",
    descriptionAr: "معلومات عن أمراض الجلد والشعر والأظافر.",
    image: "/images/accueil-dermatologie-medicale-hd.webp",
    icon: Stethoscope,
    className: "medical",
  },
  {
    title: "Dermatologie chirurgicale",
    arabic: "جراحة الجلد",
    description: "Informations sur les interventions dermatologiques, à confirmer auprès du cabinet.",
    descriptionAr: "معلومات عن التدخلات الجلدية، يرجى تأكيد توفرها مع العيادة.",
    image: "/images/accueil-dermatologie-chirurgicale-hd.webp",
    icon: Scissors,
    className: "surgical",
  },
  {
    title: "Dermatologie esthétique et laser",
    arabic: "الجلدية التجميلية والليزر",
    description: "Informations sur l’esthétique et le laser. Prestations à confirmer auprès du médecin.",
    descriptionAr: "معلومات عن التجميل والليزر. يرجى تأكيد الخدمات مع الطبيب.",
    image: "/images/accueil-dermatologie-laser-hd.webp",
    icon: Sparkles,
    className: "laser",
  },
];

const topics = [
  { fr: "Acné et dermatoses inflammatoires", ar: "حب الشباب والأمراض الجلدية الالتهابية", icon: CircleDot, path: "specialites" },
  { fr: "Troubles de la pigmentation", ar: "اضطرابات تصبغ الجلد", icon: Hexagon, path: "specialites" },
  { fr: "Cheveux et cuir chevelu", ar: "الشعر وفروة الرأس", icon: Waves, path: "specialites" },
  { fr: "Lésions cutanées", ar: "الآفات الجلدية", icon: Ribbon, path: "specialites" },
  { fr: "Laser et lumière", ar: "الليزر والضوء", icon: Sun, path: "traitements" },
  { fr: "Traitements injectables", ar: "العلاجات بالحقن", icon: Syringe, path: "traitements" },
  { fr: "Santé capillaire", ar: "صحة الشعر", icon: Waves, path: "specialites" },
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
      streetAddress: clinic.address,
      addressLocality: "Kénitra",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema).replace(/</g, "\\u003c") }} />
      <section className="home-hero">
        <div className="home-hero-art">
          <Image src="/images/accueil-reception-illustration.webp" alt="" fill priority unoptimized sizes="(max-width: 700px) 100vw, 56vw" />
          <span className="home-hero-art-note">{fr ? "Image d’illustration" : "صورة توضيحية"}</span>
        </div>
        <div className="container home-hero-inner">
          <div className="home-hero-copy">
            <span className="eyebrow">{fr ? "Votre peau, notre expertise" : "العناية ببشرتكم"}</span>
            <h1>
              {fr ? <>Centre de<br />Dermatologie <em>Laser &amp; Esthétique</em></> : <>مركز الأمراض<br />الجلدية <em>الليزر والتجميل</em></>}
            </h1>
            <p className="home-location">{fr ? "Dr. Zanouni · Dermatologue à Kénitra" : "الدكتور الزنوني · طبيب جلدية بالقنيطرة"}</p>
            <p className="home-lead">{fr
              ? "Bienvenue au Centre de dermatologie Dr Zanouni. Découvrez les domaines de la dermatologie et contactez le cabinet pour préparer votre visite."
              : "مرحباً بكم في مركز الدكتور الزنوني للأمراض الجلدية. اكتشفوا مجالات طب الجلد وتواصلوا مع العيادة للتحضير لزيارتكم."}</p>
            <div className="home-hero-actions">
              <Link className="button button-green" href={localizedPath(locale, "rendez-vous")}><CalendarDays size={18} aria-hidden="true" />{fr ? "Prendre un rendez-vous" : "طلب موعد"}</Link>
              <Link className="button button-outline" href={localizedPath(locale, "cabinet")}><ArrowRight size={18} aria-hidden="true" />{fr ? "Découvrir le Centre" : "اكتشف العيادة"}</Link>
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
        {specialties.map(({ title, arabic, description, descriptionAr, image, icon: Icon, className }) => (
          <article className={`home-specialty ${className}`} key={title}>
            <Image className="home-specialty-art" src={image} alt="" fill sizes="(max-width: 700px) 75vw, 25vw" />
            <div className="home-specialty-content">
              <span className="home-specialty-icon"><Icon size={30} strokeWidth={1.7} aria-hidden="true" /></span>
              <h2>{fr ? title : arabic}</h2>
              <p>{fr ? description : descriptionAr}</p>
              <Link className="text-link" href={localizedPath(locale, "specialites")}>{fr ? "En savoir plus" : "اكتشف المزيد"} <ArrowRight size={19} aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </section>
      <p className="container home-illustration-note">{fr ? "Illustrations indicatives. Les prestations sont à confirmer auprès du cabinet." : "صور توضيحية. يرجى تأكيد الخدمات المتاحة مع العيادة."}</p>

      <section className="container home-topics">
        <h2 className="home-section-title">{fr ? "Les domaines de la dermatologie" : "مجالات طب الجلد"}</h2>
        <div className="home-topics-grid">
          {topics.map(({ fr: title, ar, icon: Icon, path }) => (
            <Link className="home-topic" key={title} href={localizedPath(locale, path)}>
              <Icon size={35} strokeWidth={1.4} aria-hidden="true" />
              <span>{fr ? title : ar}</span>
            </Link>
          ))}
        </div>
        <p className="home-topics-note">{fr ? "Ces thèmes sont présentés à titre informatif ; les soins disponibles sont à confirmer." : "هذه المواضيع للمعلومات العامة؛ يرجى تأكيد العلاجات المتوفرة."}</p>
      </section>

      <section className="home-closing">
        <div className="container">
          <div className="home-cta">
            <CalendarDays size={52} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h2>{fr ? "Prenez rendez-vous dès aujourd’hui" : "اطلبوا موعداً اليوم"}</h2>
              <p>{fr ? "Contactez le cabinet pour connaître les disponibilités. Votre rendez-vous sera confirmé par l’équipe." : "تواصلوا مع العيادة لمعرفة المواعيد المتاحة. سيؤكد الفريق موعدكم."}</p>
            </div>
            <Link className="button button-primary" href={localizedPath(locale, "rendez-vous")}>{fr ? "Prendre un rendez-vous" : "طلب موعد"} <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <div className="container home-contact-summary">
        <div><strong>{clinic.name}</strong><br />{clinic.address}</div>
        <div><a href={`tel:${clinic.telephoneInternational}`}>{clinic.telephone}</a> · <a href={clinic.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16} aria-hidden="true" /> {fr ? "Itinéraire" : "الاتجاهات"}</a></div>
      </div>
    </div>
  );
}
