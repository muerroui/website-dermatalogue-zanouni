import { Activity, ArrowDown, ArrowUpRight, CalendarDays, ChevronDown, ClipboardCheck, ClipboardList, MessagesSquare, ScanSearch } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AtlasBackground } from "@/components/atlas-background";
import { SpecialtyContactBanner } from "@/components/specialty-contact-banner";
import { clinic } from "@/config/clinic";
import { isLocale, localizedPath, pageMetadata, type Locale } from "@/lib/site";
import { getSpecialtyBySlug, specialties } from "@/lib/specialites";
import {
  getSpecialtyPillarBySlug,
  specialtyPillarPageCopy,
  specialtyPillars,
} from "@/lib/specialty-pillars";
import { getSpecialtyTopicBySlugs } from "@/lib/specialty-topics";
import "./pillar-editorial.css";

const journeyIcons = {
  conversation: MessagesSquare,
  examination: ScanSearch,
  plan: ClipboardCheck,
  followUp: Activity,
};

export function generateStaticParams() {
  return specialtyPillars.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: value, slug } = await params;
  if (!isLocale(value)) return {};
  const pillar = getSpecialtyPillarBySlug(slug);
  if (!pillar) return {};

  return pageMetadata(
    value,
    pillar.metaTitle[value],
    pillar.metaDescription[value],
    `specialites/${pillar.slug}`,
  );
}

export default async function SpecialtyPillarPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: value, slug } = await params;
  if (!isLocale(value)) notFound();
  const locale: Locale = value;
  const pillar = getSpecialtyPillarBySlug(slug);
  if (!pillar) notFound();

  const copy = specialtyPillarPageCopy[locale];
  const title = getSpecialtyBySlug(pillar.slug)?.title[locale] ?? pillar.metaTitle[locale];
  const pageUrl = `${clinic.website}${localizedPath(locale, `specialites/${pillar.slug}`)}`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: copy.home,
        item: `${clinic.website}${localizedPath(locale)}`,
      },
      { "@type": "ListItem", position: 2, name: title, item: pageUrl },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pillar.faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question[locale],
      acceptedAnswer: { "@type": "Answer", text: answer[locale] },
    })),
  };
  const relatedSpecialties = specialties.filter(({ slug: specialtySlug }) => specialtySlug !== pillar.slug);

  return (
    <>
    <div className="pillar-editorial">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />

      <section className="pillar-editorial-hero">
        <div className="pillar-editorial-shell">
          <nav className="pillar-editorial-breadcrumb" aria-label={locale === "fr" ? "Fil d’Ariane" : "مسار التنقل"}>
            <ol>
              <li><Link href={localizedPath(locale)}>{copy.home}</Link></li>
              <li aria-current="page">{title}</li>
            </ol>
          </nav>
          <div className="pillar-editorial-hero-layout">
            <div className="pillar-editorial-hero-heading">
              <span className="pillar-editorial-eyebrow">{copy.reassuranceTitle}</span>
              <h1>{title}</h1>
            </div>
            <div className="pillar-editorial-hero-image">
              <Image
                src={pillar.heroImage}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, 55vw"
                preload
              />
              <span className="pillar-editorial-image-caption" aria-hidden="true">Centre de Dermatologie <span>—</span> Dr. Zanouni</span>
            </div>
            <div className="pillar-editorial-hero-copy">
              <p>{pillar.introduction[locale]}</p>
              <div className="pillar-editorial-actions">
                <Link className="button button-green" href={localizedPath(locale, "rendez-vous")}>
                  <CalendarDays size={18} aria-hidden="true" />
                  {locale === "fr" ? "Rendez-vous via WhatsApp" : "طلب موعد عبر واتساب"}
                </Link>
                <a className="pillar-editorial-text-link" href="#specialty-atlas">
                  {copy.discover}
                  <ArrowDown size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pillar-editorial-reasons" aria-labelledby="specialty-reasons-title">
        <div className="pillar-editorial-shell pillar-editorial-reasons-layout">
          <div>
            <h2 id="specialty-reasons-title">{copy.reasonsTitle}</h2>
            <p>{copy.reasonsIntro}</p>
          </div>
          <ul>
            {pillar.consultationReasons.map((reason) => (
              <li key={reason.fr}>{reason[locale]}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pillar-editorial-atlas relative overflow-clip" id="specialty-atlas" aria-labelledby="specialty-atlas-title">
        <AtlasBackground />
        <div className="pillar-editorial-shell pillar-editorial-atlas-layout relative z-10">
          <div className="pillar-editorial-atlas-intro">
            <span className="pillar-editorial-atlas-label">{locale === "fr" ? "L’atlas du cabinet" : "دليل العيادة"}</span>
            <h2 id="specialty-atlas-title">
              {locale === "fr" ? "Explorez les sujets qui vous concernent." : "اكتشفوا المواضيع التي تهمكم."}
            </h2>
            <p>
              {locale === "fr"
                ? "Des grandes familles aux sujets précis, retrouvez les thèmes de cette spécialité."
                : "اكتشفوا مجالات هذا التخصص ومواضيعه المختلفة."}
            </p>
            <div className="pillar-editorial-atlas-root">
              <span>{locale === "fr" ? "Votre spécialité" : "التخصص"}</span>
              <strong>{title}</strong>
            </div>
            <p className="pillar-editorial-atlas-note">{copy.availabilityNote}</p>
          </div>
          <div className="pillar-editorial-atlas-nav">
            <p className="pillar-editorial-atlas-hint">{copy.atlasHint}</p>
            <ul className="pillar-editorial-atlas-branches">
              {pillar.categories.map((group) => (
                <li className="pillar-editorial-atlas-branch" id={group.slug} key={group.slug}>
                  <h3 className="pillar-editorial-atlas-category">{group.title[locale]}</h3>
                  <ul className="pillar-editorial-atlas-topics">
                    {group.items.map((entry) => {
                      const hasTopicPage = Boolean(getSpecialtyTopicBySlugs(pillar.slug, entry.slug));
                      return (
                        <li id={`${group.slug}--${entry.slug}`} key={entry.slug}>
                          <details>
                            <summary>
                              {entry.title[locale]}
                              <ChevronDown size={15} aria-hidden="true" />
                            </summary>
                            <div className="pillar-editorial-atlas-panel">
                              <p>{entry.description[locale]}</p>
                              {hasTopicPage ? (
                                <Link
                                  className="pillar-editorial-atlas-link"
                                  href={localizedPath(locale, `specialites/${pillar.slug}/${entry.slug}`)}
                                >
                                  <span>{copy.atlasReadMore}</span>
                                  <ArrowUpRight size={15} aria-hidden="true" />
                                </Link>
                              ) : null}
                            </div>
                          </details>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pillar-editorial-journey" aria-labelledby="specialty-pillar-journey-title">
        <div className="pillar-editorial-journey-background" aria-hidden="true">
          <svg className="pillar-editorial-journey-contours is-top" viewBox="0 0 600 300" fill="none" focusable="false">
            <g stroke="currentColor" strokeWidth="1">
              <path d="M-20 40C90-5 164 126 288 98S463 3 620 60" />
              <path d="M-20 62C90 17 164 148 288 120S463 25 620 82" />
              <path d="M-20 84C90 39 164 170 288 142S463 47 620 104" />
              <path d="M-20 106C90 61 164 192 288 164S463 69 620 126" />
              <path d="M-20 128C90 83 164 214 288 186S463 91 620 148" />
              <path d="M-20 150C90 105 164 236 288 208S463 113 620 170" />
              <path d="M-20 172C90 127 164 258 288 230S463 135 620 192" />
              <path d="M-20 194C90 149 164 280 288 252S463 157 620 214" />
            </g>
          </svg>
          <svg className="pillar-editorial-journey-contours is-bottom" viewBox="0 0 600 300" fill="none" focusable="false">
            <g stroke="currentColor" strokeWidth="1">
              <path d="M-20 40C90-5 164 126 288 98S463 3 620 60" />
              <path d="M-20 62C90 17 164 148 288 120S463 25 620 82" />
              <path d="M-20 84C90 39 164 170 288 142S463 47 620 104" />
              <path d="M-20 106C90 61 164 192 288 164S463 69 620 126" />
              <path d="M-20 128C90 83 164 214 288 186S463 91 620 148" />
              <path d="M-20 150C90 105 164 236 288 208S463 113 620 170" />
              <path d="M-20 172C90 127 164 258 288 230S463 135 620 192" />
              <path d="M-20 194C90 149 164 280 288 252S463 157 620 214" />
            </g>
          </svg>
        </div>
        <div className="pillar-editorial-shell">
          <div className="pillar-editorial-journey-heading">
            <span className="pillar-editorial-eyebrow">{copy.journeyLabel}</span>
            <h2 id="specialty-pillar-journey-title">{copy.journeyTitle}</h2>
            <p>{copy.journeyIntro}</p>
          </div>
          <ol className="pillar-editorial-steps">
            {pillar.journeySteps.map((step, index) => {
              const StepIcon = journeyIcons[step.icon];
              return (
                <li key={step.title.fr}>
                  <div className="pillar-editorial-step-card">
                    <div className="pillar-editorial-step-header">
                      <StepIcon size={28} strokeWidth={1.25} aria-hidden="true" />
                      <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <h3>{step.title[locale]}</h3>
                    <p>{step.description[locale]}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="pillar-editorial-journey-note">
            <ClipboardList size={18} aria-hidden="true" />
            <span>{copy.preparationText}</span>
          </p>
        </div>
      </section>

      <section className="pillar-editorial-faq" aria-labelledby="specialty-pillar-faq-title">
        <div className="pillar-editorial-shell pillar-editorial-faq-layout">
          <div className="pillar-editorial-faq-heading">
            <span className="pillar-editorial-eyebrow">{title}</span>
            <h2 id="specialty-pillar-faq-title">{copy.faqTitle}</h2>
          </div>
          <div className="pillar-editorial-faq-list">
            {pillar.faq.map(({ question, answer }) => (
              <details key={question.fr}>
                <summary>
                  <span>{question[locale]}</span>
                  <ChevronDown size={19} aria-hidden="true" />
                </summary>
                <p>{answer[locale]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pillar-editorial-related" aria-labelledby="specialty-pillar-related-title">
        <div className="pillar-editorial-shell">
          <div className="pillar-editorial-related-heading">
            <span className="pillar-editorial-eyebrow">{copy.reassuranceTitle}</span>
            <h2 id="specialty-pillar-related-title">{copy.relatedTitle}</h2>
          </div>
          <div className="pillar-editorial-related-grid">
            {relatedSpecialties.map((related) => (
              <article key={related.slug}>
                <div className="pillar-editorial-related-image">
                  <Image src={related.image} alt="" fill sizes="(max-width: 760px) 96px, 150px" />
                </div>
                <div>
                  <h3>{related.title[locale]}</h3>
                  <p>{related.description[locale]}</p>
                  <Link href={localizedPath(locale, `specialites/${related.slug}`)}>
                    {copy.relatedLink}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </div>
    <SpecialtyContactBanner
      locale={locale}
      title={copy.finalCtaTitle}
      description={copy.finalCtaText}
      buttonLabel={copy.contact}
    />
    </>
  );
}
