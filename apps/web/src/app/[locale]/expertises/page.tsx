import React from 'react';
import type { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import { ChevronRight } from 'lucide-react';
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
    <div className="bg-white text-ink min-h-screen">
      <section className="pt-28 pb-8 lg:pt-32 lg:pb-10 bg-[#EDF2F7] border-b border-ink/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 flex justify-end">
          <h1 className="font-sans text-2xl sm:text-3xl font-normal uppercase tracking-[0.06em] text-ink">
            {isEn ? 'Expertise' : 'Expertises'}
          </h1>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <Breadcrumbs items={[{ label: isEn ? 'Expertise' : 'Expertises' }]} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
            {EXPERTISE_BRANCHES.map((branch) => (
              <div key={branch.slug} className="space-y-3">
                <h2 className="font-sans text-xl sm:text-[22px] font-normal text-ink">
                  <Link
                    href={`/expertises/${branch.slug}`}
                    className="hover:text-info transition-colors"
                  >
                    {isEn ? branch.titleEn : branch.titleFr}
                  </Link>
                </h2>
                <p className="text-[13.5px] text-ink-muted leading-relaxed">
                  {isEn ? branch.subtitleEn : branch.subtitleFr}
                </p>
                <div className="pt-1">
                  <Link
                    href={`/expertises/${branch.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink hover:text-info transition-colors group"
                  >
                    <span>{isEn ? 'Learn more' : 'En savoir plus'}</span>
                    <ChevronRight className="w-3.5 h-3.5 rounded-full bg-ink text-white p-0.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
