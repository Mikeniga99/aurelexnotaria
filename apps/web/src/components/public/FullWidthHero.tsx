import React from 'react';
import Image from 'next/image';

interface FullWidthHeroProps {
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt: string;
}

export function FullWidthHero({
  title,
  subtitle,
  imageSrc,
  imageAlt,
}: FullWidthHeroProps) {
  return (
    <section className="relative min-h-[480px] lg:min-h-[560px] flex flex-col justify-center overflow-hidden pt-36 pb-28 lg:pt-44 lg:pb-36 bg-[#060D1F]">
      {/* Image de fond en plein écran */}
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060D1F]/92 via-[#060D1F]/70 to-[#060D1F]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060D1F] via-transparent to-black/40" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-6">
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-md">
          {title}
        </h1>
        {subtitle && (
          <p className="text-base sm:text-lg lg:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed font-normal drop-shadow-sm">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
