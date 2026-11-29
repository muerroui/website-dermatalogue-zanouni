'use client';

import Image from 'next/image';
import Link from 'next/link';
import { LucideIcon, ArrowRight } from 'lucide-react';

interface MobileConditionCardProps {
  title: string;
  arabic: string;
  detail: string;
  detailAr: string;
  image: string;
  icon: LucideIcon;
  locale: string;
  link: string;
}

export function MobileConditionCard({
  title,
  arabic,
  detail,
  detailAr,
  image,
  icon: Icon,
  locale,
  link,
}: MobileConditionCardProps) {
  const fr = locale === 'fr';

  return (
    <article className="home-condition">
      <Image
        src={image}
        alt={fr ? title : arabic}
        fill
        sizes="(max-width: 768px) 100vw, 25vw"
        quality={80}
        style={{ objectFit: 'cover' }}
      />
      <div className="home-condition-body">
        <span className="home-condition-icon">
          <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h3>{fr ? title : arabic}</h3>
        <p>{fr ? detail : detailAr}</p>
        <Link href={link} aria-label={fr ? `Découvrir: ${title}` : `اكتشف: ${arabic}`}>
          {fr ? 'En savoir plus' : 'اكتشف المزيد'} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
