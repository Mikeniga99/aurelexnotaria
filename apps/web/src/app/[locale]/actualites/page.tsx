import React from 'react';
import type { Metadata } from 'next';
import { CurvedSplitHero } from '@/components/public/CurvedSplitHero';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';
import { NOTAIRES_FRANCE_NEWS } from '@/data/actualites';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn ? 'Insights & Legal Guides' : 'Actualités & Guides Notariaux',
    description: isEn
      ? 'Notarial law updates, property tax analyses, and estate planning news from Notaires de France.'
      : 'Actualités des Notaires de France : conjoncture immobilière, droit de la famille, fiscalité et réformes notariales.',
    alternates: {
      canonical: `/${locale}/actualites`,
      languages: { fr: '/fr/actualites', en: '/en/actualites' },
    },
  };
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';

  return (
    <div className="bg-paper text-ink min-h-screen">
      <CurvedSplitHero
        title={isEn ? 'Insights & Notarial Guides' : 'Actualités & Guides Notariaux'}
        subtitle={
          isEn
            ? 'Official news, legislative updates, and real estate market reports from Notaires de France.'
            : 'Les actualités officielles, évolutions législatives et notes de conjoncture des Notaires de France.'
        }
        imageSrc="/images/etude_paris_realiste.jpg"
        imageAlt={isEn ? 'Insights & Notarial Guides — Paris' : 'Actualités juridiques Aurelex Notaires Paris'}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <Breadcrumbs locale={locale} items={[{ label: isEn ? 'Insights' : 'Actualités' }]} />

          <div className="text-center space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              {isEn ? 'News from Notaires de France' : 'Actualités des notaires de France'}
            </h2>
            <div className="w-16 h-0.5 bg-brass mx-auto" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NOTAIRES_FRANCE_NEWS.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border border-line/80 rounded-[2px] p-7 shadow-xs hover:shadow-md hover:border-ink/25 transition-all flex flex-col justify-start"
              >
                <h3 className="font-sans text-[17px] font-semibold text-ink leading-snug group-hover:text-info transition-colors">
                  {isEn ? item.titleEn : item.title}
                </h3>
                <div className="mt-2.5 text-[12.5px] font-medium text-brass">
                  {isEn ? item.dateEn : item.date}
                </div>
                <p className="mt-3 text-[13.5px] text-ink-muted leading-relaxed">
                  {isEn ? item.excerptEn : item.excerpt}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
