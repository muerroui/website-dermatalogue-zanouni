"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, UserRound } from "lucide-react";
import type { Locale } from "@/lib/site";

const exampleReviews = [
  { fr: "Un accueil chaleureux et une équipe attentive.", ar: "استقبال ودود وفريق يهتم بالمرضى." },
  { fr: "Une consultation claire, dans un cadre rassurant.", ar: "استشارة واضحة في أجواء مطمئنة." },
  { fr: "Une expérience agréable et des conseils à l’écoute.", ar: "تجربة مريحة ونصائح تراعي احتياجات المريض." },
];

export function HomeReviews({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(1);
  const fr = locale === "fr";
  const move = (offset: number) => setActive((current) => (current + offset + exampleReviews.length) % exampleReviews.length);

  return (
    <div className="home-reviews">
      <div className="home-reviews-viewport">
        <button className="home-reviews-arrow" type="button" onClick={() => move(-1)} aria-label={fr ? "Avis précédent" : "الرأي السابق"}>
          <ChevronLeft size={23} aria-hidden="true" />
        </button>
        <div className="home-trust-cards" aria-live="polite">
          {exampleReviews.map((_, position) => {
            const index = (active + position + exampleReviews.length - 1) % exampleReviews.length;
            const review = exampleReviews[index];
            return (
              <blockquote className="home-trust-card" key={review.fr}>
                {position === 1 && <span className="home-trust-card-badge">{fr ? "Avis fictif" : "رأي افتراضي"}</span>}
                <div className="home-trust-card-heading">
                  <Image src="/images/google-g.png" width={256} height={256} alt="" />
                  <div>
                    <strong>{fr ? "Avis Google" : "تقييم Google"}</strong>
                    <small>{fr ? "Exemple fictif" : "مثال افتراضي"}</small>
                  </div>
                </div>
                <span className="home-trust-stars" aria-hidden="true">★★★★★</span>
                <p>{fr ? review.fr : review.ar}</p>
                <Quote className="home-trust-quote" aria-hidden="true" />
                <div className="home-trust-card-footer">
                  <span className="home-trust-avatar"><UserRound size={20} aria-hidden="true" /></span>
                  <span className="home-trust-card-footer-copy">
                    <strong>{fr ? "Profil d’exemple" : "ملف تجريبي"}</strong>
                    <small>{fr ? "Avis fictif" : "رأي افتراضي"}</small>
                  </span>
                </div>
              </blockquote>
            );
          })}
        </div>
        <button className="home-reviews-arrow" type="button" onClick={() => move(1)} aria-label={fr ? "Avis suivant" : "الرأي التالي"}>
          <ChevronRight size={23} aria-hidden="true" />
        </button>
      </div>
      <div className="home-reviews-dots" role="group" aria-label={fr ? "Choisir un avis fictif" : "اختيار رأي افتراضي"}>
        {exampleReviews.map((review, index) => (
          <button key={review.fr} type="button" onClick={() => setActive(index)} aria-pressed={active === index} aria-label={fr ? `Avis fictif ${index + 1}` : `رأي افتراضي ${index + 1}`} />
        ))}
      </div>
    </div>
  );
}
