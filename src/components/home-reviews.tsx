"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, UserRound } from "lucide-react";
import type { Locale } from "@/lib/site";

const reviews = [
  { name: "Anas Nadri", text: "Docteur très compétent." },
  { name: "Mustapha Benaddi", text: "D’une compétence incomparable, très attentif, prend le temps de comprendre le besoin de son patient et surtout d’expliquer le processus. Je recommande vivement." },
  { name: "ayoub elaid", text: "" },
];

export function HomeReviews({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(1);
  const fr = locale === "fr";
  const move = (offset: number) => setActive((current) => (current + offset + reviews.length) % reviews.length);

  return (
    <div className="home-reviews">
      <div className="home-reviews-viewport">
        <button className="home-reviews-arrow" type="button" onClick={() => move(-1)} aria-label={fr ? "Avis précédent" : "الرأي السابق"}>
          <ChevronLeft size={23} aria-hidden="true" />
        </button>
        <div className="home-trust-cards" aria-live="polite">
          {reviews.map((_, position) => {
            const index = (active + position + reviews.length - 1) % reviews.length;
            const review = reviews[index];
            return (
              <blockquote className="home-trust-card" key={review.name}>
                <div className="home-trust-card-heading">
                  <Image src="/images/google-g.png" width={256} height={256} alt="" />
                  <div>
                    <strong>{fr ? "Avis Google" : "تقييم Google"}</strong>
                    <small>{review.name}</small>
                  </div>
                </div>
                <span className="home-trust-stars" aria-hidden="true">★★★★★</span>
                {review.text && <p>{review.text}</p>}
                <Quote className="home-trust-quote" aria-hidden="true" />
                <div className="home-trust-card-footer">
                  <span className="home-trust-avatar"><UserRound size={20} aria-hidden="true" /></span>
                  <span className="home-trust-card-footer-copy">
                    <strong>{review.name}</strong>
                    <small>{fr ? "Avis Google" : "تقييم Google"}</small>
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
      <div className="home-reviews-dots" role="group" aria-label={fr ? "Choisir un avis" : "اختيار تقييم"}>
        {reviews.map((review, index) => (
          <button key={review.name} type="button" onClick={() => setActive(index)} aria-pressed={active === index} aria-label={fr ? `Avis de ${review.name}` : `تقييم ${review.name}`} />
        ))}
      </div>
    </div>
  );
}
