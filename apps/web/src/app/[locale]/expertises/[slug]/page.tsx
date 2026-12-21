import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { CurvedSplitHero } from '@/components/public/CurvedSplitHero';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';
import { EXPERTISE_BRANCHES, getExpertiseBySlug } from '@/data/expertises';

export function generateStaticParams() {
  const locales = ['fr', 'en'];
  return locales.flatMap((locale) =>
    EXPERTISE_BRANCHES.map((branch) => ({
      locale,
      slug: branch.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const branch = getExpertiseBySlug(slug);
  if (!branch) return {};

  const isEn = locale === 'en';
  return {
    title: `${isEn ? branch.titleEn : branch.titleFr} | Aurelex Notaires`,
    description: isEn ? branch.subtitleEn : branch.subtitleFr,
    alternates: {
      canonical: `/${locale}/expertises/${branch.slug}`,
      languages: {
        fr: `/fr/expertises/${branch.slug}`,
        en: `/en/expertises/${branch.slug}`,
      },
    },
  };
}

export default async function ExpertiseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const branch = getExpertiseBySlug(slug);

  if (!branch) {
    notFound();
  }

  const isEn = locale === 'en';
  const otherBranches = EXPERTISE_BRANCHES.filter((b) => b.slug !== branch.slug);
  const prestations = isEn ? branch.prestationsEn : branch.prestationsFr;

  return (
    <div className="bg-paper text-ink min-h-screen">
      <CurvedSplitHero
        title={isEn ? branch.titleEn : branch.titleFr}
        subtitle={isEn ? branch.subtitleEn : branch.subtitleFr}
        imageSrc={branch.img}
        imageAlt={isEn ? branch.titleEn : branch.titleFr}
      />

      {/* Fil d'Ariane discret + Manifeste éditorial asymétrique */}
      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 lg:space-y-16">
          <Breadcrumbs
            items={[
              { label: isEn ? 'Expertise' : 'Expertises', href: '/expertises' },
              { label: isEn ? branch.shortTitleEn : branch.shortTitleFr },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-4 lg:pt-2">
              <div className="w-8 h-[1px] bg-accent" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                {isEn ? branch.eyebrowEn : branch.eyebrowFr}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-7">
              <p className="font-serif text-[28px] sm:text-[34px] lg:text-[40px] font-normal text-ink leading-[1.2] tracking-[-0.01em] max-w-[30ch]">
                {isEn ? branch.descEn : branch.descFr}
              </p>
              <p className="text-[15.5px] sm:text-[16px] text-ink-muted leading-[1.85] max-w-[60ch]">
                {isEn ? branch.introEn : branch.introFr}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bande plein cadre papier teinté — Index des actes & prestations */}
      <section className="bg-paper-surface border-y border-line py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-serif text-[32px] sm:text-[36px] font-normal text-ink leading-[1.12]">
                {isEn ? 'Regulated Deeds & Services' : 'Actes & prestations réglementés'}
              </h2>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted tabular-nums">
                {String(prestations.length).padStart(2, '0')} {isEn ? 'areas of intervention' : 'domaines d’intervention'}
              </p>
            </div>

            <ol className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0 border-t border-ink/15">
              {prestations.map((item, idx) => (
                <li
                  key={idx}
                  className="py-6 border-b border-line flex flex-col gap-3"
                >
                  <span className="font-serif text-[26px] leading-none text-ink/30 tabular-nums select-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[15px] text-ink leading-[1.7]">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Bande d'approche plein cadre encre profonde */}
      <section className="bg-ink text-paper py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="space-y-4 max-w-[58ch]">
            <div className="w-10 h-[1px] bg-brass" aria-hidden="true" />
            <h3 className="font-serif text-[30px] sm:text-[36px] font-normal text-paper leading-[1.15]">
              {isEn ? branch.approcheTitleEn : branch.approcheTitleFr}
            </h3>
            <p className="text-[15px] text-paper/75 leading-[1.75] font-light">
              {isEn ? branch.approcheTextEn : branch.approcheTextFr}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/rendez-vous"
              className="inline-flex items-center justify-center bg-paper hover:bg-paper-surface text-ink px-8 py-4 rounded-[2px] text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors whitespace-nowrap"
            >
              {isEn ? 'Request an appointment' : 'Prendre rendez-vous'}
            </Link>
          </div>
        </div>
      </section>

      {/* Navigation horizontale vers les autres pôles */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
            {isEn ? 'Continue reading' : 'Explorer nos autres expertises'}
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-ink/15">
            {otherBranches.map((other, idx) => (
              <li
                key={other.slug}
                className="border-b border-line lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <Link
                  href={`/expertises/${other.slug}`}
                  className="group flex flex-col justify-between gap-6 py-6 lg:px-6 lg:first:pl-0 lg:last:pr-0 h-full hover:bg-paper-surface/60 transition-colors"
                >
                  <span className="text-[11px] font-medium tracking-[0.16em] text-ink-muted tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-[24px] font-normal text-ink group-hover:text-accent transition-colors leading-[1.15]">
                    {isEn ? other.shortTitleEn : other.shortTitleFr}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
