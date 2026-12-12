import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { AppointmentForm } from '@/components/public/AppointmentForm';
import { ScrollReveal } from '@/components/public/ScrollReveal';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn ? 'Book a Consultation' : 'Prendre Rendez-vous en Ligne',
    description: isEn
      ? 'Request an in-person or video consultation with a notary at Aurelex Notaires Paris.'
      : 'Demandez un rendez-vous à l’étude ou en visioconférence avec un notaire d’Aurelex Notaires.',
    alternates: { canonical: `/${locale}/rendez-vous`, languages: { fr: '/fr/rendez-vous', en: '/en/rendez-vous' } },
  };
}

export default async function AppointmentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';

  return (
    <AppointmentContent locale={locale} isEn={isEn} />
  );
}

function AppointmentContent({ locale, isEn }: { locale: string; isEn: boolean }) {
  const t = useTranslations('appointment');

  return (
    <div className="bg-[#F8FAFC] text-slate-900 min-h-screen">

      {/* ── HERO AVEC FORME COURBE ET IMAGE ── */}
      <section className="relative min-h-[480px] lg:min-h-[540px] bg-ink overflow-hidden flex items-center pt-32 pb-16 lg:pt-36 lg:pb-24">
        {/* Image de fond complète */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/rdv.webp"
            alt="Rendez-vous Aurelex Notaires"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-ink/40" />
        </div>

        {/* Panneau gauche avec forme incurvée */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full flex">
          <div className="w-full lg:w-7/12 bg-[#0B1938]/95 sm:bg-[#0B1938] p-8 sm:p-12 lg:p-16 rounded-3xl lg:rounded-tr-[140px] lg:rounded-br-[140px] shadow-2xl border border-white/15 backdrop-blur-md space-y-5">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.18]">
              {t('title')}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal max-w-xl">
              {t('subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* ── CORPS DE PAGE ── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
          <Breadcrumbs items={[{ label: t('title') }]} />

          {/* Formulaire */}
          <ScrollReveal variant="card" delay={120}>
            <AppointmentForm />
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
