import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';
import { EXPERTISE_BRANCHES } from '@/data/expertises';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn ? 'Our Expertise | Aurelex Notaires' : 'Nos Expertises | Aurelex Notaires',
    description: isEn
      ? 'Explore our six core notarial practice areas: wealth strategy, estate planning, corporate law, real estate, family law, and financing.'
      : 'Découvrez nos six pôles de compétences notariales : stratégie patrimoniale, patrimoine, entreprise, immobilier, famille et financement.',
    alternates: {
      canonical: `/${locale}/expertises`,
      languages: { fr: '/fr/expertises', en: '/en/expertises' },
    },
  };
}

export default async function ExpertisesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';

  return (
    <div className="bg-paper text-ink min-h-screen">
      <section className="pt-32 pb-14 lg:pt-40 lg:pb-16 bg-ink text-paper border-b-2 border-accent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/70">
            {isEn ? 'Practice Areas' : 'Nos Pôles de Compétences'}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight max-w-3xl">
            {isEn ? 'Six areas of notarial expertise' : 'Six pôles d’expertise notariale'}
          </h1>
          <p className="text-sm sm:text-base text-paper/80 max-w-2xl leading-relaxed">
            {isEn
              ? 'Select a practice area below to explore the regulated deeds, advisory services, and support provided by Aurelex Notaires.'
              : 'Sélectionnez un pôle ci-dessous pour découvrir les actes réglementés, conseils et prestations dédiés de l’étude Aurelex Notaires.'}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <Breadcrumbs items={[{ label: isEn ? 'Expertise' : 'Expertises' }]} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {EXPERTISE_BRANCHES.map((branch) => (
              <article key={branch.slug} className="group flex flex-col h-full bg-white border border-line rounded-[2px] overflow-hidden">
                <Link
                  href={`/expertises/${branch.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-paper-surface border-b border-line block"
                >
                  <Image
                    src={branch.img}
                    alt={isEn ? branch.titleEn : branch.titleFr}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                    {isEn ? branch.eyebrowEn : branch.eyebrowFr}
                  </p>

                  <h2 className="mt-2 font-serif text-2xl font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
                    <Link href={`/expertises/${branch.slug}`}>
                      {isEn ? branch.titleEn : branch.titleFr}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-[14px] text-ink-muted leading-relaxed flex-1">
                    {isEn ? branch.subtitleEn : branch.subtitleFr}
                  </p>

                  <div className="mt-5 pt-4 border-t border-line">
                    <Link
                      href={`/expertises/${branch.slug}`}
                      className="inline-flex items-center justify-between w-full text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ink group-hover:text-accent transition-colors"
                    >
                      <span>{isEn ? 'Explore this area' : 'Découvrir la page'}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
