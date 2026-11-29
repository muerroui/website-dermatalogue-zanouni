import type { Locale } from "@/lib/site";

export const specialties = [
  {
    slug: "dermatologie-medicale",
    title: {
      fr: "Dermatologie médicale",
      ar: "الأمراض الجلدية",
    },
    description: {
      fr: "Une question sur votre peau, vos cheveux ou vos ongles ? Le cabinet est à votre écoute pour vous orienter.",
      ar: "هل لديكم سؤال حول البشرة أو الشعر أو الأظافر؟ العيادة في خدمتكم لتوجيهكم إلى الخطوة المناسبة.",
    },
    image: "/images/accueil-dermatologie-medicale-hd.webp",
  },
  {
    slug: "dermatologie-chirurgicale",
    title: {
      fr: "Dermatologie chirurgicale",
      ar: "جراحة الجلد",
    },
    description: {
      fr: "Une lésion vous préoccupe ? Contactez le cabinet pour savoir comment elle peut être évaluée et quelles options envisager après examen.",
      ar: "هل تثير إحدى العلامات الجلدية قلقكم؟ تواصلوا مع العيادة لمعرفة كيفية تقييمها والخيارات الممكنة بعد الفحص.",
    },
    image: "/images/accueil-dermatologie-chirurgicale-hd.webp",
  },
  {
    slug: "dermatologie-esthetique-laser",
    title: {
      fr: "Dermatologie esthétique & laser",
      ar: "الجلدية التجميلية والليزر",
    },
    description: {
      fr: "Envie d’en savoir plus sur l’esthétique ou le laser ? Contactez le cabinet pour découvrir les possibilités et les prestations proposées.",
      ar: "ترغبون في معرفة المزيد عن الجلدية التجميلية أو الليزر؟ تواصلوا مع العيادة للتعرّف على الإمكانات المتاحة.",
    },
    image: "/images/accueil-dermatologie-laser-hd.webp",
  },
] satisfies Array<{
  slug: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  image: string;
}>;

export function getSpecialtyBySlug(slug: string) {
  return specialties.find((specialty) => specialty.slug === slug);
}
