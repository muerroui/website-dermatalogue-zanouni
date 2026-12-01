'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, ArrowRight } from 'lucide-react';

interface HomeMobileHeroProps {
  locale: string;
  localizedPath: (locale: string, path: string) => string;
}

export function HomeMobileHero({ locale, localizedPath }: HomeMobileHeroProps) {
  const fr = locale === 'fr';

  return (
    <section className="home-hero">
      <div className="container home-hero-inner" style={{ display: 'flex', flexDirection: 'column' }}>
        {/* Mobile-first image placement */}
        <div className="home-hero-art">
          <Image
            src="/images/accueil-reception-illustration.webp"
            alt={fr ? 'Illustration de la réception' : 'صورة توضيحية للاستقبال'}
            fill
            priority
            quality={85}
            sizes="(max-width: 768px) 100vw, 56vw"
            style={{ objectFit: 'cover' }}
          />
          <span className="home-hero-art-note">{fr ? 'Image d\'illustration' : 'صورة توضيحية'}</span>
        </div>

        <div className="home-hero-copy">
          <span className="eyebrow">{fr ? 'Votre peau, notre expertise' : 'العناية ببشرتكم'}</span>
          <h1>
            {fr ? (
              <>
                Centre de Dermatologie <em>Laser &amp; Esthétique</em>
              </>
            ) : (
              <>
                مركز الأمراض الجلدية <em>الليزر والتجميل</em>
              </>
            )}
          </h1>
          <p className="home-location">
            {fr ? 'Dr. Zanouni · Dermatologue à Kénitra' : 'الدكتور الزنوني · طبيب جلدية بالقنيطرة'}
          </p>
          <p className="home-lead">
            {fr
              ? 'Bienvenue au Centre de dermatologie Dr Zanouni. Découvrez les domaines de la dermatologie et contactez le cabinet pour préparer votre visite.'
              : 'مرحباً بكم في مركز الدكتور الزنوني للأمراض الجلدية. اكتشفوا مجالات طب الجلد وتواصلوا مع العيادة للتحضير لزيارتكم.'}
          </p>
          <div className="home-hero-actions">
            <Link className="button button-green" href={localizedPath(locale, 'rendez-vous')}>
              <CalendarDays size={18} aria-hidden="true" />
              {fr ? 'Rendez-vous via WhatsApp' : 'طلب موعد عبر واتساب'}
            </Link>
            <Link className="button button-outline" href={localizedPath(locale, 'cabinet')}>
              {fr ? 'Découvrir le Centre' : 'اكتشف العيادة'}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
