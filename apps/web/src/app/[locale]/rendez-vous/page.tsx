import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { AppointmentForm } from '@/components/public/AppointmentForm';
import { ScrollReveal } from '@/components/public/ScrollReveal';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';
import { CurvedSplitHero } from '@/components/public/CurvedSplitHero';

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

      {/* ── HERO COURBÉ AVEC IMAGE ── */}
      <CurvedSplitHero
        title={t('title')}
        subtitle={t('subtitle')}
        imageSrc="/images/rdv.webp"
        imageAlt="Rendez-vous Aurelex Notaires"
      />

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
