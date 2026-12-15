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
    <section className="relative min-h-[380px] lg:min-h-[440px] flex flex-col pt-[68px] lg:pt-[72px] bg-[#1D3E82] overflow-hidden">
      <div className="relative flex-1 flex flex-col lg:flex-row items-stretch">
        {/* Image à droite */}
        <div className="relative order-2 lg:order-none min-h-[260px] lg:min-h-0 lg:h-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[54%] z-0">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 54vw"
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Panneau bleu gauche avec courbe organique qui recouvre une partie de l'image */}
        <div className="relative order-1 lg:order-none z-10 w-full lg:w-[50%] bg-[#1D3E82] flex items-center">
          <div className="w-full max-w-[680px] lg:ml-auto px-5 sm:px-8 lg:pl-12 lg:pr-8 py-12 lg:py-16 space-y-5">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.14] tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                {subtitle}
              </p>
            )}
          </div>

          {/* Courbe vectorielle nette côté droit (desktop) */}
          <svg
            className="hidden lg:block absolute top-0 bottom-0 left-full h-full w-28 xl:w-36 -ml-px pointer-events-none text-[#1D3E82]"
            viewBox="0 0 120 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,0 C115,85 115,315 0,400 L0,0 Z" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  );
}
