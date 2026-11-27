import { BookOpenCheck, CircleAlert, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site-shell";
import { isLocale, pageMetadata, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "fr" ? "Conseils dermatologiques" : "نصائح جلدية", locale === "fr" ? "Conseils et informations dermatologiques — contenus en cours de validation médicale." : "نصائح ومعلومات جلدية — المحتوى قيد المراجعة الطبية.", "conseils");
}

export default async function AdvicePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale: Locale = value;
  const fr = locale === "fr";
  return <>
    <PageHero locale={locale} eyebrow={fr ? "Conseils & actualités" : "نصائح ومستجدات"} title={fr ? "Conseils dermatologiques" : "نصائح في طب الجلد"} description={fr ? "Des informations compréhensibles et utiles ont leur place ici — uniquement après relecture et validation médicale." : "مكان للمعلومات المفيدة والواضحة، بعد المراجعة والاعتماد الطبي فقط."} />
    <section className="section">
      <div className="container">
        <div className="contact-card" style={{ maxWidth: 820, margin: "auto", textAlign: "center" }}>
          <BookOpenCheck size={42} style={{ color: "#b68b2a" }} />
          <h2 style={{ color: "var(--green-deep)" }}>{fr ? "Les articles arrivent après validation médicale" : "ستُنشر المقالات بعد المراجعة الطبية"}</h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.75 }}>{fr ? "Aucun article médical n’est publié automatiquement. Les contenus seront préparés, sourcés et validés par un professionnel de santé avant leur mise en ligne." : "لا تُنشر المقالات الطبية تلقائياً. ستتم كتابة المحتويات وإسنادها إلى مصادر ومراجعتها من قبل مختص صحي قبل النشر."}</p>
          <div className="notice" style={{ textAlign: "left", marginTop: 22 }}><CircleAlert size={18} style={{ verticalAlign: "middle", marginRight: 7 }} />{fr ? "Ce site ne fournit pas de diagnostic. En cas de problème de santé, adressez-vous à un professionnel de santé." : "لا يقدم هذا الموقع تشخيصاً. عند وجود مشكلة صحية، يرجى استشارة مختص صحي."}</div>
          <div style={{ marginTop: 22 }}><span className="text-link"><ShieldCheck size={16} />{fr ? "Sources et validation prévues pour chaque article" : "سيتم توثيق مصادر ومراجعة كل مقال"}</span></div>
        </div>
      </div>
    </section>
  </>;
}
