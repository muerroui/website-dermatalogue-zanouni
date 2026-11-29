import { ArrowLeft, ArrowUpRight, CalendarDays } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdviceCard } from "@/components/advice-card";
import { adviceArticles, getAdviceBySlug } from "@/lib/advice";
import { isLocale, localizedPath, pageMetadata } from "@/lib/site";
import "../conseils.css";

export function generateStaticParams() {
  return adviceArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const article = getAdviceBySlug(slug);
  if (!article) return {};
  return {
    ...pageMetadata(locale, article.title[locale], article.excerpt[locale], `conseils/${slug}`),
    robots: { index: false, follow: true },
  };
}

export default async function AdviceArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const article = getAdviceBySlug(slug);
  if (!article) notFound();
  const fr = locale === "fr";
  const related = adviceArticles.filter((item) => item.slug !== slug);
  return (
    <div className="journal journal-article-page">
      <header className="journal-article-hero">
        <div className="journal-shell">
          <nav className="journal-breadcrumb" aria-label={fr ? "Fil d’Ariane" : "مسار التنقل"}>
            <Link href={localizedPath(locale)}>{fr ? "Accueil" : "الرئيسية"}</Link><span aria-hidden="true">/</span><Link href={localizedPath(locale, "conseils")}>{fr ? "Conseils" : "النصائح"}</Link><span aria-hidden="true">/</span><span aria-current="page">{article.title[locale]}</span>
          </nav>
          <div className="journal-article-heading">
            <span className="journal-category">{article.category[locale]}</span>
            <h1>{article.title[locale]}</h1>
            <p>{article.excerpt[locale]}</p>
          </div>
          <div className="journal-article-image"><Image src={article.image} alt="" fill sizes="(max-width: 760px) 100vw, 1200px" preload /></div>
        </div>
      </header>

      <div className="journal-shell journal-reading-layout">
        <article className="journal-article-body">
          <p className="journal-review-note">{fr ? "Article informatif en attente de validation médicale. Il ne remplace pas une consultation." : "مقال معلوماتي بانتظار المراجعة الطبية، ولا يغني عن الاستشارة."}</p>
          <p className="journal-lead">{article.introduction[locale]}</p>
          {article.sections.map((section) => (
            <section id={section.id} key={section.id}>
              <h2>{section.title[locale]}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph.fr}>{paragraph[locale]}</p>)}
            </section>
          ))}
          <div className="journal-source"><h2>{fr ? "Pour aller plus loin" : "للمزيد من المعلومات"}</h2><p>{fr ? "Source consultée" : "المصدر"} : <a href={article.source.url} target="_blank" rel="noreferrer">{article.source.title} <ArrowUpRight size={15} aria-hidden="true" /></a></p></div>
        </article>
        <aside className="journal-sidebar">
          <div className="journal-sidebar-inner">
            <h2>{fr ? "Dans cet article" : "في هذا المقال"}</h2>
            <nav aria-label={fr ? "Sommaire de l’article" : "فهرس المقال"}><ol>{article.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title[locale]}</a></li>)}</ol></nav>
            <div className="journal-sidebar-cta"><CalendarDays size={23} aria-hidden="true" /><strong>{fr ? "Parlons de votre peau" : "لنتحدث عن بشرتكم"}</strong><p>{fr ? "Pour un conseil adapté à votre situation, contactez le cabinet." : "للحصول على مشورة تناسب حالتكم، تواصلوا مع العيادة."}</p><Link href={localizedPath(locale, "rendez-vous")}>{fr ? "Demander un rendez-vous" : "طلب موعد"} <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
          </div>
        </aside>
      </div>
      <section className="journal-related journal-shell">
        <div className="journal-section-head"><div><span className="journal-script">{fr ? "Continuez la lecture" : "تابعوا القراءة"}</span><h2>{fr ? "À lire aussi" : "اقرؤوا أيضاً"}</h2></div><Link className="journal-text-link" href={localizedPath(locale, "conseils")}>{fr ? "Tous les articles" : "كل المقالات"} <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        <div className="journal-grid journal-grid-related">{related.map((item) => <AdviceCard key={item.slug} article={item} locale={locale} />)}</div>
        <Link className="journal-back-link" href={localizedPath(locale, "conseils")}><ArrowLeft size={17} aria-hidden="true" />{fr ? "Retour au journal" : "العودة إلى المجلة"}</Link>
      </section>
    </div>
  );
}
