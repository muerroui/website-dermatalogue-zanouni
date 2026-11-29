import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdviceCard } from "@/components/advice-card";
import { adviceArticles } from "@/lib/advice";
import { isLocale, localizedPath, pageMetadata } from "@/lib/site";
import "./conseils.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "fr" ? "Conseils dermatologiques" : "نصائح جلدية", locale === "fr" ? "Explorez nos articles sur la peau, les cheveux et la pigmentation." : "اكتشفوا مقالاتنا عن البشرة والشعر والتصبغات.", "conseils");
}

export default async function AdvicePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const fr = locale === "fr";
  const featured = adviceArticles[0];
  return (
    <div className="journal">
      <section className="journal-cover">
        <div className="journal-shell">
          <nav className="journal-breadcrumb" aria-label={fr ? "Fil d’Ariane" : "مسار التنقل"}>
            <Link href={localizedPath(locale)}>{fr ? "Accueil" : "الرئيسية"}</Link><span aria-hidden="true">/</span><span>{fr ? "Conseils" : "النصائح"}</span>
          </nav>
          <div className="journal-cover-grid">
            <div className="journal-cover-copy">
              <span className="journal-script">{fr ? "Le journal du cabinet" : "مجلة العيادة"}</span>
              <h1>{fr ? <>Votre peau mérite <em>toute votre attention.</em></> : <>بشرتكم تستحق <em>كل الاهتمام.</em></>}</h1>
              <p>{fr ? "Des repères pour mieux comprendre votre peau, vos cheveux et les gestes qui les accompagnent au quotidien." : "معلومات تساعدكم على فهم بشرتكم وشعركم والعناية بهما كل يوم."}</p>
              <a className="journal-cover-link" href="#articles">{fr ? "Explorer les articles" : "اكتشفوا المقالات"} <ArrowDown size={18} aria-hidden="true" /></a>
            </div>
            <Link className="journal-cover-art" href={localizedPath(locale, `conseils/${featured.slug}`)} aria-label={fr ? `Lire : ${featured.title.fr}` : `قراءة: ${featured.title.ar}`}>
              <Image src={featured.image} alt="" fill sizes="(max-width: 760px) 100vw, 55vw" preload />
              <span className="journal-cover-art-label">{fr ? "À découvrir" : "اكتشفوا"} <ArrowUpRight size={18} aria-hidden="true" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="journal-library journal-shell" id="articles">
        <div className="journal-section-head">
          <div><span className="journal-script">{fr ? "À votre rythme" : "على مهل"}</span><h2>{fr ? "Les derniers conseils" : "أحدث النصائح"}</h2></div>
          <p>{fr ? "Trois sujets pour vous accompagner et préparer vos questions." : "ثلاثة مواضيع لمرافقتكم ومساعدتكم على تحضير أسئلتكم."}</p>
        </div>
        <p className="journal-review-note">{fr ? "Articles informatifs en attente de validation médicale. Ils ne remplacent pas une consultation." : "مقالات معلوماتية بانتظار المراجعة الطبية، ولا تغني عن الاستشارة."}</p>
        <div className="journal-grid">{adviceArticles.map((article) => <AdviceCard key={article.slug} article={article} locale={locale} />)}</div>
      </section>

      <section className="journal-cta journal-shell">
        <Sparkles size={25} aria-hidden="true" />
        <div><h2>{fr ? "Une question sur votre peau ?" : "لديكم سؤال عن بشرتكم؟"}</h2><p>{fr ? "Chaque peau a son histoire. Échangeons sur la vôtre." : "لكل بشرة قصتها. لنتحدث عن قصتكم."}</p></div>
        <Link className="button button-primary" href={localizedPath(locale, "rendez-vous")}>{fr ? "Demander un rendez-vous" : "طلب موعد"} <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
