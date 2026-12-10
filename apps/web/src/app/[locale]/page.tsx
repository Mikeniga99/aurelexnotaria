import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import {
  Users,
  Home,
  Shield,
  Briefcase,
  UserCheck,
  Scale,
  Handshake,
  Lock,
  Calendar,
  ArrowRight,
  FileCheck2,
  Building2,
} from 'lucide-react';
import { NotaryFeeSimulator } from '@/components/public/NotaryFeeSimulator';
import { ScrollReveal } from '@/components/public/ScrollReveal';
import { PrepareAppointmentSection } from '@/components/public/PrepareAppointmentSection';
import { NotarialFaqSection } from '@/components/public/NotarialFaqSection';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn
      ? 'Aurelex Notaires | Civil Law Notary Practice in Paris'
      : 'Aurelex Notaires | Office Notarial Paris Ier',
    description: isEn
      ? 'Paris-based civil law notary practice advising individuals, families, and businesses on real estate, estate planning, and corporate transactions.'
      : 'Office notarial à Paris Ier : actes authentiques en droit immobilier, droit de la famille, successions, transmission d’entreprise et gestion de patrimoine.',
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fr: '/fr',
        en: '/en',
      },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const tHero = await getTranslations('hero');
  const tExp = await getTranslations('expertises');
  const tAbout = await getTranslations('about');

  const serviceCards = [
    {
      title: tExp('family'),
      sub: isEn ? 'Marriage, gifts, inheritance' : 'Mariage, donation, succession',
      img: '/images/domaine_famille.jpg',
      icon: Users,
      href: '/expertises#famille',
    },
    {
      title: tExp('realEstate'),
      sub: isEn ? 'Acquisitions, sales, leases' : 'Achat, vente, bail commercial',
      img: '/images/domaine_immobilier.jpg',
      icon: Home,
      href: '/expertises#immobilier',
    },
    {
      title: tExp('wealth'),
      sub: isEn ? 'Tax strategy & asset transfer' : 'Transmission & fiscalité',
      img: '/images/domaine_patrimoine.jpg',
      icon: Shield,
      href: '/expertises#patrimoine',
    },
    {
      title: tExp('business'),
      sub: isEn ? 'Incorporation, M&A, Dutreil' : 'Création, cession, Pacte Dutreil',
      img: '/images/domaine_entreprise.jpg',
      icon: Briefcase,
      href: '/expertises#affaires',
    },
    {
      title: isEn ? 'Dedicated Counsel' : 'Conseil personnalisé',
      sub: isEn ? 'Direct notary contact' : 'Un interlocuteur unique',
      img: '/images/domaine_international.jpg',
      icon: UserCheck,
      href: '/rendez-vous',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Notary',
    name: 'Aurelex Notaires',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://aurelexnotaria.vercel.app',
    telephone: '+33 1 42 68 50 00',
    email: 'contact@aurelex-notaires.fr',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '18, Place Vendôme',
      addressLocality: 'Paris',
      postalCode: '75001',
      addressCountry: 'FR',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:30',
      },
    ],
  };

  return (
    <div className="bg-[#F8FAFC] text-slate-900 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── HERO ── */}
      <section className="relative min-h-[80vh] lg:min-h-[86vh] flex flex-col justify-center overflow-hidden pt-28 pb-32 lg:pb-36">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/arriere_grand_ecran.jpg"
            alt="Office Notarial Aurelex Notaires Paris"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060D1F]/90 via-[#060D1F]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060D1F]/70 via-transparent to-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <div className="max-w-2xl space-y-6">
            <ScrollReveal variant="title" delay={80}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Aurelex Notaires
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="focus" delay={120}>
              <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-white/95 leading-snug">
                {tHero('title')}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="focus" delay={150}>
              <p className="text-sm sm:text-base text-slate-200 max-w-lg leading-relaxed font-normal">
                {tHero('subtitle')}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="card" delay={180}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/rendez-vous"
                  className="inline-flex items-center gap-2 bg-[#D4B483] hover:bg-[#c5a065] text-slate-950 font-bold px-7 py-3.5 rounded-full text-xs uppercase tracking-wider shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.96]"
                >
                  <span>{tHero('ctaAppointment')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/etude"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-full text-xs uppercase tracking-wider border border-white/30 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.96]"
                >
                  <Building2 className="w-4 h-4 text-[#D4B483]" />
                  <span>{isEn ? 'Discover the firm' : 'Découvrir l’étude'}</span>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── DOMAINES D'EXPERTISE ── */}
      <section className="relative z-20 -mt-16 sm:-mt-20 lg:-mt-24 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {serviceCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <ScrollReveal key={idx} variant="card" delay={idx * 40} className="h-full">
                <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col border border-slate-100 group h-full">
                  <div className="h-32 sm:h-36 relative overflow-hidden bg-slate-100">
                    <Image
                      src={card.img}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="-mt-5 mx-auto w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center relative z-10 text-slate-700 group-hover:text-[#8A6D3B] group-hover:border-[#D4B483] transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="p-4 pt-2 text-center flex-1 flex flex-col justify-between space-y-2">
                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        {card.sub}
                      </p>
                    </div>

                    <Link
                      href={card.href}
                      className="text-xs font-bold text-slate-700 hover:text-[#8A6D3B] inline-flex items-center justify-center gap-1 mt-3 transition-colors pt-1"
                    >
                      <span>{tExp('viewDetail')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── PRÉSENTATION DE L'ÉTUDE ── */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <ScrollReveal variant="glide-left">
                <div className="relative aspect-[4/5] max-h-[500px] overflow-hidden rounded-3xl shadow-xl border border-slate-200 bg-white">
                  <Image
                    src="/images/etude_paris_realiste.jpg"
                    alt="Immeuble de l’office notarial Aurelex Notaires à Paris"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-4 space-y-5">
              <ScrollReveal variant="eyebrow" delay={40}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8A6D3B]">
                  {tAbout('badge')}
                </span>
              </ScrollReveal>

              <ScrollReveal variant="title" delay={80}>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950 leading-tight">
                  {tAbout('title')}
                </h2>
              </ScrollReveal>

              <ScrollReveal variant="focus" delay={120}>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {tAbout('description')}
                </p>
              </ScrollReveal>

              <ScrollReveal variant="glide-right" delay={150}>
                <div className="pt-1">
                  <Link
                    href="/etude"
                    className="inline-flex items-center gap-2 bg-[#0B1938] hover:bg-[#060D1F] text-white px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5 active:scale-[0.96]"
                  >
                    <span>{isEn ? 'Learn more' : 'Découvrir l’office'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-3 space-y-4">
              {[
                { icon: Scale, label: tAbout('value1Title') },
                { icon: Lock, label: tAbout('value2Title') },
                { icon: Handshake, label: tAbout('value3Title') },
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <ScrollReveal key={idx} variant="counter" delay={idx * 50}>
                    <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs hover:border-[#D4B483]/60 transition-colors">
                      <div className="w-11 h-11 rounded-xl bg-[#F9F5EE] text-[#8A6D3B] flex items-center justify-center shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                        {item.label}
                      </span>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── ENGAGEMENTS & GARANTIES DÉONTOLOGIQUES ── */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal variant="title">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950 leading-tight">
                  {tAbout('valuesTitle')}
                </h2>
              </ScrollReveal>

              <ScrollReveal variant="card" delay={60}>
                <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#0B1938] text-[#D4B483] flex items-center justify-center shrink-0">
                      <FileCheck2 className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-bold text-slate-900 text-base">
                        {isEn ? 'Authentic deeds & national jurisdiction' : 'Actes authentiques & compétence nationale'}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {isEn
                          ? 'In accordance with French notarial law, our deeds carry enforceable legal force across the entire territory, backed by mandatory professional liability insurance.'
                          : 'Conformément au statut d’officier public et ministériel, nos actes confèrent date certaine et force exécutoire sur l’ensemble du territoire national.'}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-[#0B1938] tabular-nums">100 %</div>
                      <div className="text-xs text-slate-500 mt-0.5">{isEn ? 'Regulated fees' : 'Tarif réglementé'}</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-[#0B1938] tabular-nums">48 h</div>
                      <div className="text-xs text-slate-500 mt-0.5">{isEn ? 'First response' : 'Réponse initiale'}</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-[#0B1938] tabular-nums">RGPD</div>
                      <div className="text-xs text-slate-500 mt-0.5">{isEn ? 'Encrypted portal' : 'GED sécurisée'}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal variant="glide-right" delay={80}>
                <div className="relative h-[280px] sm:h-[340px] rounded-3xl overflow-hidden shadow-lg border border-slate-200">
                  <Image
                    src="/images/domaine_patrimoine.jpg"
                    alt={isEn ? 'Notarial deed signing' : 'Signature d’acte notarié'}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060D1F]/40 via-transparent to-transparent" />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── SIMULATEUR DE FRAIS ── */}
      <section id="simulateur" className="py-16 lg:py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <ScrollReveal variant="eyebrow" delay={40}>
              <div className="inline-flex items-center gap-2 bg-[#F9F5EE] text-[#0B1938] border border-[#D4B483]/50 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <span>{isEn ? 'Official Statutory Scale' : 'Barème Légal Officiel'}</span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="title" delay={80}>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-950">
                {isEn ? 'Notarial Fee Estimator' : 'Simulateur Réglementé des Frais Notariaux'}
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="focus" delay={110}>
              <p className="text-sm text-slate-600">
                {isEn
                  ? 'Estimate disbursements, transfer taxes, and regulated notarial emoluments for your acquisition.'
                  : 'Estimez immédiatement les débours, droits de mutation et émoluments réglementés de votre acquisition.'}
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="card" delay={120}>
            <NotaryFeeSimulator />
          </ScrollReveal>
        </div>
      </section>

      {/* ── PRÉPARER VOTRE RENDEZ-VOUS (PIÈCES À RÉUNIR) ── */}
      <PrepareAppointmentSection isEn={isEn} />

      {/* ── FAQ NOTARIALE ── */}
      <NotarialFaqSection isEn={isEn} />

      {/* ── BANNIÈRE CTA ── */}
      <section className="py-14 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="bg-[#0B1938] rounded-3xl p-8 sm:p-10 lg:p-12 relative overflow-hidden shadow-xl text-white border border-[#D4B483]/25">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <ScrollReveal variant="glide-left" delay={60}>
              <div className="flex items-center gap-6 text-center lg:text-left flex-col sm:flex-row">
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                  <Calendar className="w-7 h-7 text-[#D4B483]" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                    {isEn ? 'Schedule an appointment online' : 'Prenez rendez-vous en ligne'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-normal">
                    {isEn
                      ? 'Our secretariat will confirm your slot within 48 business hours.'
                      : 'Notre secrétariat vous confirme votre créneau sous 48 heures ouvrées.'}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="card" delay={100}>
              <div className="shrink-0">
                <Link
                  href="/rendez-vous"
                  className="inline-flex items-center gap-2 bg-[#D4B483] hover:bg-[#c5a065] text-slate-950 font-bold px-8 py-4 rounded-full text-xs uppercase tracking-wider shadow-lg transition-transform hover:-translate-y-0.5 active:scale-[0.96]"
                >
                  <span>{tHero('ctaAppointment')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
