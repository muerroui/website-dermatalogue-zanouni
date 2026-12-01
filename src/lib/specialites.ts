import type { Locale } from "@/lib/site";

export const specialties = [
  {
    slug: "dermatologie-medicale",
    title: {
      fr: "Dermatologie médicale",
      ar: "الأمراض الجلدية",
    },
    description: {
      fr: "Diagnostic et prise en charge des maladies de la peau, des cheveux et des ongles : acné, eczéma, psoriasis, chute de cheveux et troubles de la pigmentation.",
      ar: "تشخيص أمراض الجلد والشعر والأظافر ومتابعتها، بما فيها حب الشباب والأكزيما والصدفية وتساقط الشعر واضطرابات التصبغ.",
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
      fr: "Examen des lésions et des bosses cutanées, puis discussion des options de prise en charge chirurgicale selon le diagnostic et les besoins du patient.",
      ar: "فحص الآفات والنتوءات الجلدية ومناقشة خيارات العلاج الجراحي وفق التشخيص واحتياجات المريض.",
    },
    image: "/images/accueil-dermatologie-chirurgicale-hd.webp",
  },
  {
    slug: "dermatologie-esthetique-laser",
    title: {
      fr: "Dermatologie esthétique & laser",
      ar: "طب الجلد والعلاجات بالليزر",
    },
    description: {
      fr: "Soins dermatologiques et traitements au laser pour les cicatrices, les rougeurs ou les troubles de la pigmentation, selon l’évaluation médicale.",
      ar: "العناية بالجلد والعلاج بالليزر لبعض الندبات والاحمرار واضطرابات التصبغ، وفق التقييم الطبي.",
    },
    image: "/images/accueil-dermatologie-laser-net.webp",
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
