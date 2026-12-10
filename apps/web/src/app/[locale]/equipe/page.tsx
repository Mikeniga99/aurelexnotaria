import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { getTranslations } from 'next-intl/server';
import { Mail, Calendar, Phone } from 'lucide-react';
import { ScrollReveal } from '@/components/public/ScrollReveal';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn ? 'Our Team' : 'L’Équipe de l’Office',
    description: isEn
      ? 'Meet the partner notaries, associate notaries, and legal clerks at Aurelex Notaires Paris.'
      : 'Rencontrez les notaires associés, notaires salariés et clercs de l’office Aurelex Notaires à Paris Ier.',
    alternates: { canonical: `/${locale}/equipe`, languages: { fr: '/fr/equipe', en: '/en/equipe' } },
  };
}

const FALLBACK_MEMBERS = [
  {
    fullName: 'Me Alexandre de Saint-Germain',
    roleTitle: 'Notaire Associé Fondateur',
    email: 'a.saint-germain@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 01',
    bio: "Plus de 20 ans d'expérience au service d'investisseurs privés, de familles et d'institutionnels. Spécialiste des VEFA et des opérations immobilières complexes.",
    headerBg: 'bg-[#0B1938]',
  },
  {
    fullName: 'Me Éléonore Vaneau-Rocher',
    roleTitle: 'Notaire Associée',
    email: 'e.vaneau@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 02',
    bio: "Dédiée au droit de la famille et à la transmission de patrimoine : donations-partages transgénérationnelles, contrats de mariage et règlements successoraux.",
    headerBg: 'bg-[#1E3A8A]',
  },
  {
    fullName: 'Me Thibault Delacroix',
    roleTitle: 'Notaire Salarié',
    email: 't.delacroix@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 03',
    bio: "Accompagnement des dirigeants de PME et ETI sur les pactes d'associés, cessions de fonds de commerce et Pactes Dutreil.",
    headerBg: 'bg-[#102146]',
  },
  {
    fullName: 'Mme Sophie Marchand',
    roleTitle: 'Premier Clerc de Notaire',
    email: 's.marchand@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 04',
    bio: "Instruction des dossiers de vente immobilière résidentielle, suivi des délais légaux et liaison avec les services de publicité foncière.",
    headerBg: 'bg-slate-800',
  },
];

function getInitials(name: string): string {
  const cleaned = name.replace(/^(Me|M\.|Mme)\s+/i, '').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const t = await getTranslations('team');

  const headerPalette = ['bg-[#0B1938]', 'bg-[#1E3A8A]', 'bg-[#102146]', 'bg-slate-800'];
  let members = FALLBACK_MEMBERS;

  try {
    const dbMembers = await prisma.teamMember.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: 'asc' },
      include: { translations: true },
    });

    if (dbMembers.length > 0) {
      members = dbMembers.map((m, idx) => {
        const tr =
          m.translations.find((x) => x.locale === locale) ||
          m.translations.find((x) => x.locale === 'fr') ||
          m.translations[0];
        return {
          fullName: m.fullName,
          roleTitle: tr?.roleTitle || (isEn ? 'Notary' : 'Notaire'),
          email: m.email || 'contact@aurelex-notaires.fr',
          phone: m.phone || '+33 (0)1 42 68 50 00',
          bio: tr?.bio || '',
          headerBg: headerPalette[idx % headerPalette.length],
        };
      });
    }
  } catch {
    // Fallback to static members if DB is temporarily unreachable
  }

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden flex flex-col justify-center bg-[#060D1F]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/domaine_international.jpg"
            alt="L'Équipe Aurelex Notaires"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060D1F]/90 via-[#060D1F]/80 to-[#060D1F]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060D1F] via-transparent to-black/40" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-5">
          <ScrollReveal variant="title" delay={60}>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              {t('title')}
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="focus" delay={120}>
            <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed font-normal">
              {t('subtitle')}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <Breadcrumbs locale={locale} items={[{ label: isEn ? 'Our Team' : 'L’Équipe' }]} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {members.map((member, idx) => (
              <ScrollReveal key={idx} variant="card" delay={idx * 50} className="h-full">
                <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col justify-between">
                  <div className={`${member.headerBg} px-8 py-7 text-white relative`}>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full border-2 border-[#D4B483] bg-white/10 flex items-center justify-center shrink-0">
                        <span className="font-serif text-2xl font-extrabold text-white">
                          {getInitials(member.fullName)}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-wider text-[#D4B483] font-bold block">
                          {member.roleTitle}
                        </span>
                        <h2 className="font-serif text-2xl font-bold text-white mt-0.5 leading-tight">
                          {member.fullName}
                        </h2>
                      </div>
                    </div>
                  </div>

                  <div className="p-7 space-y-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-4">
                      {member.bio && (
                        <p className="text-sm text-slate-700 leading-relaxed font-normal">
                          {member.bio}
                        </p>
                      )}
                      {member.phone && (
                        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                          <Phone className="w-3.5 h-3.5 text-[#B08D55]" />
                          <span>{member.phone}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-2 text-xs font-bold text-[#0B1938] hover:text-blue-700 transition-colors"
                      >
                        <Mail className="w-4 h-4 text-[#B08D55]" />
                        <span>{member.email}</span>
                      </a>
                      <Link
                        href="/rendez-vous"
                        className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-[#0B1938] transition-all active:scale-[0.96] bg-slate-100 hover:bg-[#F9F5EE] px-3.5 py-1.5 rounded-full"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#B08D55]" />
                        <span>{isEn ? 'Appointment' : 'Rendez-vous'}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
