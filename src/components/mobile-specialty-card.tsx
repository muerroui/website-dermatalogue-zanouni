'use client';

import Image from 'next/image';
import Link from 'next/link';
import { LucideIcon, ArrowRight } from 'lucide-react';

interface MobileSpecialtyCardProps {
  title: string;
  arabic: string;
  description: string;
  descriptionAr: string;
  image: string;
  icon: LucideIcon;
  locale: string;
  link: string;
}

export function MobileSpecialtyCard({
  title,
  arabic,
  description,
  descriptionAr,
  image,
  icon: Icon,
  locale,
  link,
}: MobileSpecialtyCardProps) {
  const fr = locale === 'fr';

  return (
    <article className="home-specialty">
      <Image
        src={image}
        alt={fr ? title : arabic}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        quality={80}
        priority={false}
        style={{ objectFit: 'cover' }}
      />
      <div className="home-specialty-content">
        <span className="home-specialty-icon">
          <Icon size={30} strokeWidth={1.7} aria-hidden="true" />
        </span>
        <h2>{fr ? title : arabic}</h2>
        <p>{fr ? description : descriptionAr}</p>
        <Link className="text-link" href={link}>
          {fr ? 'En savoir plus' : 'اكتشف المزيد'} <ArrowRight size={19} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
