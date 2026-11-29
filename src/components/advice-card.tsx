import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { AdviceArticle } from "@/lib/advice";
import { localizedPath, type Locale } from "@/lib/site";

export function AdviceCard({ article, locale }: { article: AdviceArticle; locale: Locale }) {
  return (
    <article className="journal-card">
      <Link className="journal-card-image" href={localizedPath(locale, `conseils/${article.slug}`)} tabIndex={-1} aria-hidden="true">
        <Image src={article.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" />
      </Link>
      <div className="journal-card-copy">
        <span className="journal-category">{article.category[locale]}</span>
        <h3><Link href={localizedPath(locale, `conseils/${article.slug}`)}>{article.title[locale]}</Link></h3>
        <p>{article.excerpt[locale]}</p>
        <Link className="journal-text-link" href={localizedPath(locale, `conseils/${article.slug}`)}>
          {locale === "fr" ? "Lire l’article" : "قراءة المقال"} <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
