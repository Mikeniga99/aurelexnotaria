import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { ShieldCheck, Award, Users, Building2, Scale, Calendar, ArrowRight } from 'lucide-react';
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
    title: isEn ? 'The Firm — Paris Place Vendôme' : 'L’Étude — Place Vendôme, Paris',
    description: isEn
      ? 'History, values, and notarial certifications of Aurelex Notaires in Paris.'
      : 'Histoire, engagements déontologiques et certifications de l’office notarial Aurelex Notaires à Paris Ier.',
    alternates: { canonical: `/${locale}/etude`, languages: { fr: '/fr/etude', en: '/en/etude' } },
  };
}

const timeline = [
  { year: '1998', event: "Fondation de l'étude par Me Alexandre de Saint-Germain, Place Vendôme, Paris Ier." },
  { year: '2005', event: "Extension branche droit des affaires. Association de Me Éléonore Vaneau-Rocher." },
  { year: '2012', event: "Certification actes authentiques électroniques (AAE) et adoption du Réal." },
  { year: '2019', event: "Labellisation « Notaire de l'Entreprise » par la Chambre des Notaires de Paris." },
  { year: '2024', event: "Ouverture du service visioconférence notariale certifiée pour non-résidents." },
];

export default function AboutPage() {
  const t = useTranslations('about');

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      {/* ── HERO COURBÉ AVEC IMAGE ── */}
      <CurvedSplitHero
        title={t('title')}
        subtitle={t('description')}
        imageSrc="/images/etudes-notariales.jpg"
        imageAlt="L’Étude Aurelex Notaires Paris"
      />

      {/* ── NARRATIVE ── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
          <Breadcrumbs items={[{ label: t('badge') }]} />

          <div className="space-y-7">
              <ScrollReveal variant="eyebrow" delay={80}>
                <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  <span>Authenticité & Rigueur</span>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="title" delay={150}>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 leading-tight">
                  Une charge inscrite dans le temps long
                </h2>
              </ScrollReveal>

              <ScrollReveal variant="focus" delay={230}>
                <div className="space-y-4 text-base text-slate-700 leading-relaxed font-normal">
                  <p>
                    Fondée sur les principes séculaires du notariat français, l'étude <strong className="text-slate-950 font-bold">Aurelex Notaires</strong> perpétue une tradition d'authenticité absolue, investie d'une délégation de puissance publique par le Garde des Sceaux.
                  </p>
                  <p>
                    Dans un monde juridique en constante accélération, nous offrons un cadre de réflexion, d'analyse et de haute sécurité juridique pour vos patrimoines familiaux, immobiliers et d'entreprise.
                  </p>
                </div>
              </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-20 lg:py-28 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-16">
          <div className="text-center space-y-3">
            <ScrollReveal variant="eyebrow" delay={80}>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <span>Grandes Étapes</span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="title" delay={150}>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-950">
                Vingt-cinq ans de confiance partagée
              </h2>
            </ScrollReveal>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-blue-300 hidden md:block" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div key={i} className={`flex flex-col md:flex-row items-center gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <ScrollReveal
                    variant={i % 2 === 0 ? 'glide-left' : 'glide-right'}
                    delay={i * 60}
                    className="flex-1 w-full"
                  >
                    <div className={`bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200 shadow-xs ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="font-serif text-2xl font-extrabold text-blue-800">{item.year}</div>
                      <p className="text-sm text-slate-700 mt-1 leading-relaxed font-medium">{item.event}</p>
                    </div>
                  </ScrollReveal>

                  <div className="relative shrink-0 w-5 h-5 rounded-full bg-blue-700 border-4 border-white shadow-sm hidden md:block" />

                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALEURS ── */}
      <section className="py-20 lg:py-28 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="text-center space-y-3">
            <ScrollReveal variant="eyebrow" delay={80}>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <span>Engagements Déontologiques</span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="title" delay={150}>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-950">{t('valuesTitle')}</h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: t('value1Title'), desc: t('value1Desc'), num: '01' },
              { icon: Award, title: t('value2Title'), desc: t('value2Desc'), num: '02' },
              { icon: Users, title: t('value3Title'), desc: t('value3Desc'), num: '03' },
            ].map(({ icon: Icon, title, desc, num }, idx) => (
              <ScrollReveal key={num} variant="card" delay={idx * 100}>
                <div className="bg-white rounded-3xl p-8 relative border-2 border-slate-200 shadow-md space-y-4 hover:border-blue-400 transition-colors">
                  <span className="font-serif text-4xl font-extrabold text-blue-700/30">
                    {num}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-blue-700" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-slate-950">{title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed font-normal">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-2xl mx-auto px-5 text-center space-y-6">
          <ScrollReveal variant="quote">
            <p className="font-serif text-2xl sm:text-3xl font-bold text-slate-950 italic">« Votre confiance est notre engagement. »</p>
          </ScrollReveal>

          <ScrollReveal variant="card" delay={140}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/rendez-vous" className="inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider shadow-md transition-colors active:scale-[0.96]">
                <Calendar className="w-4 h-4 text-white" />
                <span>Prendre attache avec l'office</span>
              </Link>
              <Link href="/equipe" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider border-2 border-slate-300 transition-colors active:scale-[0.96]">
                <span>Rencontrer nos notaires</span>
                <ArrowRight className="w-4 h-4 text-blue-700" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
