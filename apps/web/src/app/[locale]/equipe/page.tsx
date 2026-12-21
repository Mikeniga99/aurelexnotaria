import React from 'react';
import type { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import { getTranslations } from 'next-intl/server';
import { CurvedSplitHero } from '@/components/public/CurvedSplitHero';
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
      ? 'Meet the partner notaries, associate notaries, legal clerks, and wealth planning specialists at Aurelex Notaires Paris.'
      : 'Rencontrez les notaires associés, notaires salariés, clercs et juristes de l’office Aurelex Notaires à Paris Ier.',
    alternates: {
      canonical: `/${locale}/equipe`,
      languages: { fr: '/fr/equipe', en: '/en/equipe' },
    },
  };
}

interface TeamMemberView {
  fullName: string;
  roleTitle: string;
  email: string;
  phone: string;
  bio: string;
}

const FALLBACK_MEMBERS = [
  {
    fullName: 'Me Alexandre de Saint-Germain',
    roleTitleFr: 'Notaire associé fondateur',
    roleTitleEn: 'Founding Partner Notary',
    email: 'a.saint-germain@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 01',
    bioFr:
      'Plus de vingt ans d’expérience auprès d’investisseurs privés, de familles et d’institutionnels. Spécialiste des VEFA et des opérations immobilières complexes.',
    bioEn:
      'Over twenty years advising private investors, families, and institutions. Specialist in off-plan developments and complex real estate transactions.',
  },
  {
    fullName: 'Me Éléonore Vaneau-Rocher',
    roleTitleFr: 'Notaire associée',
    roleTitleEn: 'Partner Notary',
    email: 'e.vaneau@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 02',
    bioFr:
      'Dédiée au droit de la famille et à la transmission patrimoniale : donations-partages transgénérationnelles, contrats de mariage et règlements successoraux.',
    bioEn:
      'Focused on family law and estate planning: intergenerational gifts, marriage contracts, and cross-border estate settlements.',
  },
  {
    fullName: 'Me Thibault Delacroix',
    roleTitleFr: 'Notaire salarié',
    roleTitleEn: 'Associate Notary',
    email: 't.delacroix@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 03',
    bioFr:
      'Accompagnement des dirigeants de PME et ETI sur les pactes d’associés, cessions de fonds de commerce, opérations de haut de bilan et Pactes Dutreil.',
    bioEn:
      'Advises business owners and mid-cap executives on shareholder agreements, business transfers, corporate structuring, and Dutreil pacts.',
  },
  {
    fullName: 'Mme Sophie Marchand',
    roleTitleFr: 'Premier clerc de notaire',
    roleTitleEn: 'Senior Legal Clerk',
    email: 's.marchand@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 04',
    bioFr:
      'Instruction des dossiers de vente immobilière résidentielle, vérification des titres de propriété, suivi des délais légaux et coordination foncière.',
    bioEn:
      'Manages residential real estate transactions, title verification, statutory deadlines, and land registry coordination.',
  },
  {
    fullName: 'M. Bastien Lefèvre',
    roleTitleFr: 'Juriste en ingénierie patrimoniale',
    roleTitleEn: 'Wealth Planning Jurist',
    email: 'b.lefevre@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 05',
    bioFr:
      'Audits civils et fiscaux, démembrement de propriété, structuration de sociétés civiles immobilières et optimisation des clauses bénéficiaires d’assurance-vie.',
    bioEn:
      'Civil and tax audits, split-interest property ownership, real estate holding structuring, and life insurance beneficiary optimization.',
  },
  {
    fullName: 'Mme Claire Beaumont',
    roleTitleFr: 'Responsable des formalités et de la taxe',
    roleTitleEn: 'Head of Formalities & Billing',
    email: 'c.beaumont@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 06',
    bioFr:
      'Supervision des formalités préalables et postérieures à la signature, enregistrement fiscal, publication au SPF et établissement des décomptes définitifs.',
    bioEn:
      'Oversees pre- and post-signing formalities, tax registration, land registry filings, and final deed settlement statements.',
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

  const localizedFallback: TeamMemberView[] = FALLBACK_MEMBERS.map((m) => ({
    fullName: m.fullName,
    roleTitle: isEn ? m.roleTitleEn : m.roleTitleFr,
    email: m.email,
    phone: m.phone,
    bio: isEn ? m.bioEn : m.bioFr,
  }));

  let members: TeamMemberView[] = localizedFallback;

  try {
    const dbMembers = await prisma.teamMember.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: 'asc' },
      include: { translations: true },
    });

    if (dbMembers.length > 0) {
      const fromDb: TeamMemberView[] = dbMembers.map((m) => {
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
        };
      });

      if (fromDb.length < 6) {
        const existingEmails = new Set(fromDb.map((m) => m.email.toLowerCase()));
        const extras = localizedFallback.filter(
          (m) => !existingEmails.has(m.email.toLowerCase())
        );
        members = [...fromDb, ...extras].slice(0, 6);
      } else {
        members = fromDb;
      }
    }
  } catch {
    // Fallback statique si la base est temporairement indisponible
  }

  return (
    <div className="bg-paper text-ink min-h-screen">
      <CurvedSplitHero
        title={t('title')}
        subtitle={t('subtitle')}
        imageSrc="/images/domaine_international.jpg"
        imageAlt={isEn ? 'Aurelex Notaires Team' : 'L’Équipe Aurelex Notaires'}
      />

      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 lg:space-y-16">
          <Breadcrumbs
            locale={locale}
            items={[{ label: isEn ? 'Our Team' : 'L’Équipe' }]}
          />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-ink/15">
            <div className="space-y-3 max-w-[54ch]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                {isEn ? '18, Place Vendôme · Paris Ier' : '18, Place Vendôme · Paris Ier'}
              </p>
              <h2 className="font-serif text-[32px] sm:text-[40px] font-normal text-ink leading-[1.12]">
                {isEn
                  ? 'Six dedicated specialists at your service'
                  : 'Six professionnels dédiés à vos actes'}
              </h2>
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted tabular-nums">
              {String(members.length).padStart(2, '0')} {isEn ? 'members' : 'collaborateurs'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-t border-line">
            {members.map((member, idx) => (
              <article
                key={member.email + idx}
                className="border-r border-b border-line p-8 sm:p-9 flex flex-col justify-between gap-8 hover:bg-paper-surface/60 transition-colors"
              >
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-[2px] bg-ink text-paper flex items-center justify-center shrink-0">
                      <span className="font-serif text-lg tracking-wide">
                        {getInitials(member.fullName)}
                      </span>
                    </div>
                    <span className="font-serif text-lg text-ink/30 tabular-nums select-none">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-accent">
                      {member.roleTitle}
                    </p>
                    <h3 className="font-serif text-[26px] font-normal text-ink leading-[1.18]">
                      {member.fullName}
                    </h3>
                  </div>

                  {member.bio && (
                    <p className="text-[14.5px] text-ink-muted leading-[1.75]">
                      {member.bio}
                    </p>
                  )}
                </div>

                <div className="pt-5 border-t border-line/80 space-y-2 text-[13px]">
                  <a
                    href={`mailto:${member.email}`}
                    className="block text-ink hover:text-accent transition-colors truncate"
                  >
                    {member.email}
                  </a>
                  <p className="text-ink-muted tabular-nums">{member.phone}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-[54ch]">
            <div className="w-10 h-[1px] bg-brass" aria-hidden="true" />
            <h2 className="font-serif text-[30px] sm:text-[36px] font-normal text-paper leading-[1.15]">
              {isEn
                ? 'Speak directly with the right specialist'
                : 'Échanger avec l’interlocuteur adapté à votre dossier'}
            </h2>
            <p className="text-[15px] text-paper/75 leading-[1.75] font-light">
              {isEn
                ? 'Each case is assigned to a dedicated partner notary and clerk from initial consultation through final signature.'
                : 'Chaque dossier est suivi par un notaire et un clerc référents, du premier rendez-vous jusqu’à la signature authentique.'}
            </p>
          </div>

          <Link
            href="/rendez-vous"
            className="inline-flex items-center justify-center bg-paper hover:bg-paper-surface text-ink px-8 py-4 rounded-[2px] text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors whitespace-nowrap shrink-0"
          >
            {isEn ? 'Request an appointment' : 'Prendre rendez-vous'}
          </Link>
        </div>
      </section>
    </div>
  );
}
