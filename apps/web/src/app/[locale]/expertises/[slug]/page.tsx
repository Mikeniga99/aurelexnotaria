import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { ArrowRight, CheckCircle2, Calendar, Scale } from 'lucide-react';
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

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <Breadcrumbs
            items={[
              { label: isEn ? 'Expertise' : 'Expertises', href: '/expertises' },
              { label: isEn ? branch.shortTitleEn : branch.shortTitleFr },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Contenu principal */}
            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                  {isEn ? branch.eyebrowEn : branch.eyebrowFr}
                </p>
                <p className="text-base sm:text-lg text-ink leading-relaxed font-medium">
                  {isEn ? branch.descEn : branch.descFr}
                </p>
                <p className="text-[15px] text-ink-muted leading-relaxed">
                  {isEn ? branch.introEn : branch.introFr}
                </p>
              </div>

              <div className="bg-white border border-line rounded-[2px] p-7 sm:p-9 space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-line">
                  <Scale className="w-5 h-5 text-accent shrink-0" />
                  <h2 className="font-serif text-2xl font-semibold text-ink">
                    {isEn ? 'Regulated Deeds & Services' : 'Actes & Prestations Réglementées'}
                  </h2>
                </div>

                <ul className="space-y-3.5">
                  {prestations.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[14.5px] text-ink-muted leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-ink shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Colonne latérale */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-line border-t-2 border-t-ink rounded-[2px] p-6 space-y-4">
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {isEn ? branch.approcheTitleEn : branch.approcheTitleFr}
                </h3>
                <p className="text-[13.5px] text-ink-muted leading-relaxed">
                  {isEn ? branch.approcheTextEn : branch.approcheTextFr}
                </p>
                <Link
                  href="/rendez-vous"
                  className="inline-flex items-center justify-center gap-2 w-full bg-ink hover:bg-info text-white px-5 py-3 rounded-lg text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>
                    {isEn ? 'Book in this practice area' : 'Prendre rendez-vous'}
                  </span>
                </Link>
              </div>

              <div className="bg-white border border-line rounded-[2px] p-6 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted pb-2 border-b border-line">
                  {isEn ? 'Other practice areas' : 'Nos autres expertises'}
                </div>
                <ul className="divide-y divide-line">
                  {otherBranches.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/expertises/${other.slug}`}
                        className="flex items-center justify-between py-3 text-[13.5px] font-medium text-ink hover:text-accent transition-colors"
                      >
                        <span>{isEn ? other.shortTitleEn : other.shortTitleFr}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-ink-muted" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
