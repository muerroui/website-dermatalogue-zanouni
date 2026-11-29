import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { clinic } from "@/config/clinic";
import { isLocale, localizedPath, pageMetadata, type Locale } from "@/lib/site";
import { getSpecialtyBySlug } from "@/lib/specialites";
import {
  getSpecialtyTopicBySlugs,
  specialtyTopicCopy,
  specialtyTopics,
} from "@/lib/specialty-topics";
import "./topic-editorial.css";

export function generateStaticParams() {
  return specialtyTopics.map((topic) => ({
    slug: topic.pillarSlug,
    topicSlug: topic.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string; topicSlug: string }>;
}): Promise<Metadata> {
  const { locale: value, slug, topicSlug } = await params;
  if (!isLocale(value)) return {};
  const topic = getSpecialtyTopicBySlugs(slug, topicSlug);
  if (!topic) return {};

  return pageMetadata(
    value,
    topic.metaTitle[value],
    topic.metaDescription[value],
    `specialites/${topic.pillarSlug}/${topic.slug}`,
  );
}

export default async function SpecialtyTopicPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string; topicSlug: string }>;
}) {
  const { locale: value, slug, topicSlug } = await params;
  if (!isLocale(value)) notFound();
  const locale: Locale = value;
  const topic = getSpecialtyTopicBySlugs(slug, topicSlug);
  if (!topic) notFound();

  const copy = specialtyTopicCopy[locale];
  const pillar = getSpecialtyBySlug(topic.pillarSlug);
  const pillarTitle = pillar?.title[locale] ?? topic.eyebrow[locale];
  const pageUrl = `${clinic.website}${localizedPath(locale, `specialites/${topic.pillarSlug}/${topic.slug}`)}`;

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
      {
        "@type": "ListItem",
        position: 2,
        name: pillarTitle,
        item: `${clinic.website}${localizedPath(locale, `specialites/${topic.pillarSlug}`)}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: topic.breadcrumbLabel[locale],
        item: pageUrl,
      },
    ],
  };

  const medicalEntitySchema =
    topic.kind === "condition"
      ? {
          "@context": "https://schema.org",
          "@type": "MedicalCondition",
          name: topic.title[locale],
          description: topic.metaDescription[locale],
          url: pageUrl,
          relevantSpecialty: {
            "@type": "MedicalSpecialty",
            name: pillarTitle,
          },
          possibleTreatment: topic.careAndTreatments.axes.map((axis) => ({
            "@type": "MedicalTherapy",
            name: axis.title[locale],
          })),
          author: {
            "@type": "Physician",
            name: "Dr. Zanouni",
            medicalSpecialty: "Dermatology",
            worksFor: {
              "@type": "MedicalClinic",
              name: clinic.name,
              address: {
                "@type": "PostalAddress",
                streetAddress: clinic.address,
                addressLocality: clinic.city,
                addressCountry: "MA",
              },
            },
          },
        }
      : {
          "@context": "https://schema.org",
          "@type": "MedicalProcedure",
          name: topic.title[locale],
          description: topic.metaDescription[locale],
          url: pageUrl,
          relevantSpecialty: {
            "@type": "MedicalSpecialty",
            name: pillarTitle,
          },
          performer: {
            "@type": "Physician",
            name: "Dr. Zanouni",
            medicalSpecialty: "Dermatology",
            worksFor: {
              "@type": "MedicalClinic",
              name: clinic.name,
              address: {
                "@type": "PostalAddress",
                streetAddress: clinic.address,
                addressLocality: clinic.city,
                addressCountry: "MA",
              },
            },
          },
        };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: topic.faq.items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question[locale],
      acceptedAnswer: {
        "@type": "Answer",
        text: answer[locale],
      },
    })),
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: topic.metaTitle[locale],
    description: topic.metaDescription[locale],
    url: pageUrl,
    dateModified: topic.eeat.updatedAtIso,
    lastReviewed: topic.eeat.updatedAtIso,
    reviewedBy: {
      "@type": "Physician",
      name: topic.eeat.authorName,
      medicalSpecialty: "Dermatology",
      url: `${clinic.website}${localizedPath(locale, "cabinet")}`,
    },
    citation: topic.eeat.sources.map((source) => source[locale]),
    mainEntity: medicalEntitySchema,
  };

  return (
    <div className="topic-editorial">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalEntitySchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema).replace(/</g, "\\u003c") }}
      />

      {/* 1. Fil d'Ariane + Hero optimisé conversion */}
      <section className="topic-editorial-hero">
        <div className="topic-editorial-shell">
          <nav
            className="topic-editorial-breadcrumb"
            aria-label={locale === "fr" ? "Fil d’Ariane" : "مسار التنقل"}
          >
            <ol>
              <li>
                <Link href={localizedPath(locale)}>{copy.home}</Link>
              </li>
              <li>
                <Link href={localizedPath(locale, `specialites/${topic.pillarSlug}`)}>
                  {pillarTitle}
                </Link>
              </li>
              <li aria-current="page">{topic.breadcrumbLabel[locale]}</li>
            </ol>
          </nav>

          <div className="topic-editorial-hero-layout">
            <div className="topic-editorial-hero-copy">
              <span className="topic-editorial-eyebrow">{topic.eyebrow[locale]}</span>
              <h1>{topic.title[locale]}</h1>
              <p>{topic.heroIntro[locale]}</p>

              <div className="topic-editorial-actions">
                <Link className="button button-green" href={localizedPath(locale, "rendez-vous")}>
                  <CalendarDays size={18} aria-hidden="true" />
                  <span>{copy.booking}</span>
                </Link>
                <a className="topic-editorial-text-link" href="#traitements">
                  <span>{copy.secondaryHeroCta}</span>
                  <ArrowDown size={17} aria-hidden="true" />
                </a>
              </div>

              <ul className="topic-editorial-reassurance">
                {topic.reassurancePoints.map((point) => (
                  <li key={point.fr}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{point[locale]}</span>
                  </li>
                ))}
              </ul>

              <p className="topic-editorial-hero-byline">
                <ShieldCheck size={15} aria-hidden="true" />
                <span>
                  {topic.eeat.validatedPrefix[locale]}{" "}
                  <Link href={localizedPath(locale, "cabinet")}>{topic.eeat.authorName}</Link>
                  {" · "}
                  <time dateTime={topic.eeat.updatedAtIso}>{topic.eeat.updatedLabel[locale]}</time>
                </span>
              </p>
            </div>

            <div className="topic-editorial-hero-media">
              <Image
                src={topic.heroImage}
                alt={topic.heroImageAlt[locale]}
                fill
                sizes="(max-width: 960px) 100vw, 48vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sommaire interne sticky */}
      <nav className="topic-editorial-toc" aria-label={copy.anchorsLabel}>
        <div className="topic-editorial-shell topic-editorial-toc-list">
          <a href="#comprendre">{copy.anchors.understand}</a>
          <a href="#quand-consulter">{copy.anchors.consult}</a>
          <a href="#traitements">{copy.anchors.treatments}</a>
          <a href="#conseils">{copy.anchors.precautions}</a>
          <a href="#faq">{copy.anchors.faq}</a>
        </div>
      </nav>

      {/* 3. Section « Comprendre [la pathologie / l'acte] » */}
      <section className="topic-editorial-section" id="comprendre" aria-labelledby="topic-understand-title">
        <div className="topic-editorial-shell topic-editorial-split">
          <div>
            <span className="topic-editorial-eyebrow">{topic.understand.eyebrow[locale]}</span>
            <h2 id="topic-understand-title">{topic.understand.title[locale]}</h2>
          </div>
          <div className="topic-editorial-understand-body">
            <p>{topic.understand.definition[locale]}</p>
            <ul className="topic-editorial-key-points">
              {topic.understand.keyPoints.map((point) => (
                <li key={point.title.fr}>
                  <h3>{point.title[locale]}</h3>
                  <p>{point.description[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Section « Quand consulter un dermatologue à Kénitra ? » */}
      <section
        className="topic-editorial-section topic-editorial-consult"
        id="quand-consulter"
        aria-labelledby="topic-consult-title"
      >
        <div className="topic-editorial-shell topic-editorial-split">
          <div className="topic-editorial-consult-intro">
            <span className="topic-editorial-eyebrow">{topic.whenToConsult.eyebrow[locale]}</span>
            <h2 id="topic-consult-title">{topic.whenToConsult.title[locale]}</h2>
            <p>{topic.whenToConsult.intro[locale]}</p>
          </div>
          <ul className="topic-editorial-signs">
            {topic.whenToConsult.signs.map((sign) => (
              <li key={sign.fr}>{sign[locale]}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Section « Axes de traitement au cabinet » */}
      <section
        className="topic-editorial-section topic-editorial-care"
        id="traitements"
        aria-labelledby="topic-care-title"
      >
        <div className="topic-editorial-shell">
          <div className="topic-editorial-care-heading">
            <span className="topic-editorial-eyebrow">{topic.careAndTreatments.eyebrow[locale]}</span>
            <h2 id="topic-care-title">{topic.careAndTreatments.title[locale]}</h2>
            <p>{topic.careAndTreatments.intro[locale]}</p>
          </div>

          <div className="topic-editorial-axes">
            {topic.careAndTreatments.axes.map((axis) => (
              <article className="topic-editorial-axis-card" key={axis.title.fr}>
                <div>
                  <h3>{axis.title[locale]}</h3>
                  <p>{axis.description[locale]}</p>
                </div>
                {axis.relatedPath && axis.relatedLabel ? (
                  <Link
                    className="topic-editorial-axis-link"
                    href={localizedPath(locale, axis.relatedPath)}
                  >
                    <span>{axis.relatedLabel[locale]}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                ) : null}
              </article>
            ))}
          </div>

          <p className="topic-editorial-medical-note">
            <Stethoscope size={18} aria-hidden="true" />
            <span>{topic.careAndTreatments.medicalNote[locale]}</span>
          </p>
        </div>
      </section>

      {/* 6. Section « Au quotidien / Précautions » + 2e illustration */}
      <section className="topic-editorial-section" id="conseils" aria-labelledby="topic-precautions-title">
        <div className="topic-editorial-shell topic-editorial-split">
          <div className="topic-editorial-precautions-aside">
            <span className="topic-editorial-eyebrow">{topic.precautions.eyebrow[locale]}</span>
            <h2 id="topic-precautions-title">{topic.precautions.title[locale]}</h2>
            <p>{topic.precautions.intro[locale]}</p>
            <div className="topic-editorial-secondary-media">
              <Image
                src={topic.secondaryImage}
                alt={topic.secondaryImageAlt[locale]}
                fill
                sizes="(max-width: 960px) 100vw, 38vw"
              />
            </div>
          </div>
          <ul className="topic-editorial-precautions-list">
            {topic.precautions.items.map((item) => (
              <li key={item.title.fr}>
                <h3>{item.title[locale]}</h3>
                <p>{item.description[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Section « FAQ SEO locale » + Validation médicale E-E-A-T */}
      <section
        className="topic-editorial-section topic-editorial-faq"
        id="faq"
        aria-labelledby="topic-faq-title"
      >
        <div className="topic-editorial-shell topic-editorial-split">
          <div>
            <span className="topic-editorial-eyebrow">{topic.faq.eyebrow[locale]}</span>
            <h2 id="topic-faq-title">{topic.faq.title[locale]}</h2>
          </div>
          <div>
            <div className="topic-editorial-faq-list">
              {topic.faq.items.map(({ question, answer }) => (
                <details key={question.fr}>
                  <summary>
                    <span>{question[locale]}</span>
                    <ChevronDown size={19} aria-hidden="true" />
                  </summary>
                  <p>{answer[locale]}</p>
                </details>
              ))}
            </div>

            <aside className="topic-editorial-eeat" aria-label={locale === "fr" ? "Validation médicale" : "الاعتماد الطبي"}>
              <div className="topic-editorial-eeat-header">
                <div className="topic-editorial-eeat-author">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <span>
                    {topic.eeat.validatedPrefix[locale]}{" "}
                    <Link href={localizedPath(locale, "cabinet")}>{topic.eeat.authorName}</Link>
                    {" — "}
                    {topic.eeat.roleLabel[locale]}
                  </span>
                </div>
                <time dateTime={topic.eeat.updatedAtIso}>{topic.eeat.updatedLabel[locale]}</time>
              </div>
              <div className="topic-editorial-eeat-sources">
                <span>{topic.eeat.sourcesLabel[locale]}</span>
                <ul>
                  {topic.eeat.sources.map((source) => (
                    <li key={source.fr}>{source[locale]}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 8. Section « Maillage interne — Pathologies & soins associés » */}
      <section
        className="topic-editorial-section topic-editorial-related"
        aria-labelledby="topic-related-title"
      >
        <div className="topic-editorial-shell">
          <span className="topic-editorial-eyebrow">{topic.related.eyebrow[locale]}</span>
          <h2 id="topic-related-title">{topic.related.title[locale]}</h2>
          <div className="topic-editorial-related-grid">
            {topic.related.items.map((related) => (
              <Link
                className="topic-editorial-related-card"
                key={related.path}
                href={localizedPath(locale, related.path)}
              >
                <div>
                  <span className="topic-editorial-related-pillar">
                    {related.pillarTitle[locale]}
                  </span>
                  <h3>{related.title[locale]}</h3>
                  <p>{related.description[locale]}</p>
                </div>
                <span className="topic-editorial-related-cta">
                  <span>{copy.exploreLink}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Bloc CTA final localisé */}
      <section className="topic-editorial-final-cta" aria-labelledby="topic-final-cta-title">
        <div className="topic-editorial-shell">
          <div className="topic-editorial-final-panel">
            <div>
              <span className="topic-editorial-eyebrow">{topic.finalCta.eyebrow[locale]}</span>
              <h2 id="topic-final-cta-title">{topic.finalCta.title[locale]}</h2>
              <p>{topic.finalCta.description[locale]}</p>
            </div>
            <div className="topic-editorial-final-actions">
              <Link className="button button-gold" href={localizedPath(locale, "rendez-vous")}>
                <CalendarDays size={18} aria-hidden="true" />
                <span>{copy.booking}</span>
              </Link>
              <Link className="button button-ghost-light" href={localizedPath(locale, "contact")}>
                <span>{copy.contactCabinet}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
