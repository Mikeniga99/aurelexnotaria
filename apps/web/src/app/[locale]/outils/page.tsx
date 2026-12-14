import React from 'react';
import type { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import { ChevronRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';
import { OUTILS_PAGES } from '@/data/outils';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn ? 'Tools & Fees | Aurelex Notaires' : 'Outils et Tarifs | Aurelex Notaires',
    description: isEn
      ? 'Appointment booking, checklists, thematic guides, fee simulator, official links, and regulated tariff policy of Aurelex Notaires.'
      : 'Prise de rendez-vous, téléchargements utiles, dossiers thématiques, outils de calculs, liens utiles, satisfaction client et politique tarifaire.',
    alternates: {
      canonical: `/${locale}/outils`,
      languages: { fr: '/fr/outils', en: '/en/outils' },
    },
  };
}

export default async function OutilsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';

  const items = [
    {
      href: '/rendez-vous',
      title: isEn ? 'Appointment Booking' : 'Prise de RDV',
      desc: isEn
        ? 'Request an in-person consultation at Place Vendôme or by video conference.'
        : 'Demandez un rendez-vous à l’étude Place Vendôme ou en visioconférence sécurisée.',
    },
    ...OUTILS_PAGES.map((page) => ({
      href: `/outils/${page.slug}`,
      title: isEn ? page.titleEn : page.titleFr,
      desc: isEn ? page.subtitleEn : page.subtitleFr,
    })),
  ];

  return (
    <div className="bg-white text-ink min-h-screen">
      <section className="pt-28 pb-8 lg:pt-32 lg:pb-10 bg-[#EDF2F7] border-b border-ink/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 flex justify-end">
          <h1 className="font-sans text-2xl sm:text-3xl font-normal uppercase tracking-[0.06em] text-ink">
            {isEn ? 'Tools & Fees' : 'Outils et Tarifs'}
          </h1>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <Breadcrumbs items={[{ label: isEn ? 'Tools & Fees' : 'Outils et Tarifs' }]} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
            {items.map((item) => (
              <div key={item.href} className="space-y-3">
                <h2 className="font-sans text-xl sm:text-[22px] font-normal text-ink">
                  <Link href={item.href} className="hover:text-info transition-colors">
                    {item.title}
                  </Link>
                </h2>
                <p className="text-[13.5px] text-ink-muted leading-relaxed">
                  {item.desc}
                </p>
                <div className="pt-1">
                  <Link
                    href={item.href}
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
