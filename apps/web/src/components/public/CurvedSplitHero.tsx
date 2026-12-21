import React from 'react';
import Image from 'next/image';

interface CurvedSplitHeroProps {
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt: string;
}

export function CurvedSplitHero({
  title,
  subtitle,
  imageSrc,
  imageAlt,
}: CurvedSplitHeroProps) {
  return (
    <section className="relative flex flex-col pt-[68px] lg:pt-[72px] bg-ink overflow-hidden">
      <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[380px] lg:min-h-[460px]">
        {/* Colonne éditoriale — encre profonde & filet laiton */}
        <div className="relative z-10 lg:col-span-6 flex items-center bg-ink">
          <div className="w-full max-w-[640px] lg:ml-auto px-6 sm:px-10 lg:pl-12 lg:pr-14 py-14 sm:py-16 lg:py-20">
            <div className="w-12 h-[1px] bg-brass mb-7" aria-hidden="true" />
            <h1 className="font-serif text-[36px] sm:text-[44px] lg:text-[52px] font-normal text-paper leading-[1.08] tracking-[-0.01em]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-6 text-[15px] sm:text-[16px] text-paper/75 leading-[1.7] max-w-[46ch] font-light">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Colonne photographique — cadrage architectural net */}
        <div className="relative lg:col-span-6 min-h-[280px] sm:min-h-[340px] lg:min-h-full bg-ink-deep lg:border-l lg:border-white/10 overflow-hidden">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[center_22%]"
            priority
          />
          {/* Voile de transition discret à la jonction */}
          <div
            className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink/45 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="lg:hidden absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/50 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Filet signature bordeaux 2px en base de section */}
      <div className="h-[2px] w-full bg-accent" aria-hidden="true" />
    </section>
  );
}
