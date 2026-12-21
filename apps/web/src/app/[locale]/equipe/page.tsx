import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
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
  photoUrl: string | null;
}

const FALLBACK_MEMBERS = [
  {
    fullName: 'Me Alexandre de Saint-Germain',
    roleTitleFr: 'Notaire associé fondateur',
    roleTitleEn: 'Founding Partner Notary',
    email: 'a.saint-germain@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 01',
    photoUrl: '/images/team-alexandre.jpg',
    bioFr:
      'Investisseurs privés, familles et institutionnels. Opérations immobilières complexes et VEFA.',
    bioEn:
      'Private investors, families, and institutions. Complex real estate and off-plan developments.',
  },
  {
    fullName: 'Me Éléonore Vaneau-Rocher',
    roleTitleFr: 'Notaire associée',
    roleTitleEn: 'Partner Notary',
    email: 'e.vaneau@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 02',
    photoUrl: '/images/team-eleonore.jpg',
    bioFr:
      'Droit de la famille, donations-partages transgénérationnelles et règlements successoraux.',
    bioEn:
      'Family law, intergenerational gifts, and cross-border estate settlements.',
  },
  {
    fullName: 'Me Thibault Delacroix',
    roleTitleFr: 'Notaire salarié',
    roleTitleEn: 'Associate Notary',
    email: 't.delacroix@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 03',
    photoUrl: '/images/team-thibault.jpg',
    bioFr:
      'Pactes d’associés, cessions de fonds de commerce et transmission d’entreprise Dutreil.',
    bioEn:
      'Shareholder agreements, business transfers, and Dutreil corporate succession pacts.',
  },
  {
    fullName: 'Mme Sophie Marchand',
    roleTitleFr: 'Premier clerc de notaire',
    roleTitleEn: 'Senior Legal Clerk',
    email: 's.marchand@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 04',
    photoUrl: '/images/team-sophie.jpg',
    bioFr:
      'Ventes immobilières résidentielles, vérification des titres et coordination foncière.',
    bioEn:
      'Residential real estate sales, title verification, and land registry coordination.',
  },
  {
    fullName: 'M. Bastien Lefèvre',
    roleTitleFr: 'Juriste en ingénierie patrimoniale',
    roleTitleEn: 'Wealth Planning Jurist',
    email: 'b.lefevre@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 05',
    photoUrl: '/images/team-bastien.jpg',
    bioFr:
      'Audits civils et fiscaux, démembrement de propriété et structuration de SCI.',
    bioEn:
      'Civil and tax audits, split-interest ownership, and real estate holding structuring.',
  },
  {
    fullName: 'Mme Claire Beaumont',
    roleTitleFr: 'Responsable des formalités et de la taxe',
    roleTitleEn: 'Head of Formalities & Billing',
    email: 'c.beaumont@aurelex-notaires.fr',
    phone: '+33 (0)1 42 68 50 06',
    photoUrl: '/images/team-claire.jpg',
    bioFr:
      'Formalités préalables et postérieures, enregistrement fiscal et publication au SPF.',
    bioEn:
      'Pre- and post-signing formalities, tax registration, and land registry filings.',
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
    photoUrl: m.photoUrl,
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
          photoUrl:
            m.photoUrl ||
            localizedFallback.find(
              (f) => f.email.toLowerCase() === (m.email || '').toLowerCase()
            )?.photoUrl ||
            null,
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

          <div className="relative overflow-x-clip py-2">
            {/* Ruban diagonal discret façon référence éditoriale */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute -top-12 -left-16 w-[520px] h-[520px] border-[14px] border-ink/[0.06] rotate-45"
            />

            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-10 gap-y-12 lg:gap-y-16">
              {members.map((member, idx) => (
                <article
                  key={member.email + idx}
                  className="flex flex-col"
                >
                  {/* Portrait vertical net 4:5 sans bordure ni arrondi */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper-surface">
                    {member.photoUrl ? (
                      <Image
                        src={member.photoUrl}
                        alt={member.fullName}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-paper-surface select-none">
                        <span
                          aria-hidden="true"
                          className="font-serif text-[52px] font-normal tracking-[0.06em] text-ink/25 leading-none"
                        >
                          {getInitials(member.fullName)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Texte épuré aligné à gauche exactement sous la photo */}
                  <div className="pt-4 flex flex-col items-start">
                    <h3 className="font-sans text-[19px] font-bold text-ink leading-[1.3] tracking-[-0.01em]">
                      {member.fullName}
                    </h3>
                    <p className="text-[15.5px] font-normal text-ink/85 leading-[1.4] mt-0.5">
                      {member.roleTitle}
                    </p>

                    {member.bio && (
                      <p className="mt-5 text-[15px] text-ink/90 leading-[1.65]">
                        {member.bio}
                      </p>
                    )}

                    <a
                      href={`mailto:${member.email}`}
                      className="mt-1 inline-flex items-center min-h-[44px] sm:min-h-0 sm:py-0.5 text-[15px] text-ink underline underline-offset-4 decoration-ink/70 hover:text-accent hover:decoration-accent transition-colors break-all"
                    >
                      {member.email}
                    </a>
                    <a
                      href={`tel:${member.phone.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center min-h-[44px] sm:min-h-0 sm:py-0.5 text-[13.5px] text-ink-muted hover:text-ink transition-colors tabular-nums"
                    >
                      {member.phone}
                    </a>
                  </div>
                </article>
              ))}
            </div>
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
