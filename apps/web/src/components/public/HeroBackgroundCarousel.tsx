'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const HERO_SLIDES = [
  {
    src: '/images/arriere-accueil.jpg',
    alt: 'Arc de Triomphe — Paris',
  },
  {
    src: '/images/accueil-hero-2.jpeg',
    alt: 'Panonceau officiel de notaire — Paris',
  },
  {
    src: '/images/accueil-hero-4.jpg',
    alt: 'Sceau Notaires de France — Apostille et Légalisation',
  },
];

export function HeroBackgroundCarousel({ intervalMs = 5000 }: { intervalMs?: number }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs]);

  return (
    <div className="absolute inset-0 z-0">
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={idx !== activeIndex}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="100vw"
            className={`object-cover object-center motion-safe:transition-transform motion-safe:duration-[6000ms] motion-safe:ease-out ${
              idx === activeIndex ? 'motion-safe:scale-110' : 'motion-safe:scale-100'
            }`}
            priority={idx === 0}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-[#060D1F]/90 via-[#060D1F]/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#060D1F]/75 via-transparent to-black/35" />

      {/* Indicateurs discrets de carrousel */}
      <div className="absolute bottom-24 sm:bottom-28 right-5 sm:right-8 lg:right-12 z-20 flex items-center gap-2">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Image ${idx + 1} : ${slide.alt}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === activeIndex
                ? 'w-6 bg-white'
                : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
