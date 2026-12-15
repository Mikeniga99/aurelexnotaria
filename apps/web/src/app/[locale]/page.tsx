import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import {
  Briefcase,
  Calendar,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Building2,
  HeartHandshake,
  Scale,
  ExternalLink,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '@/data/outils';
import { ScrollReveal } from '@/components/public/ScrollReveal';
import { TypingTitle } from '@/components/public/TypingTitle';
import { HeroBackgroundCarousel } from '@/components/public/HeroBackgroundCarousel';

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
      ? 'Aurelex Notaires provides high-level legal counsel for real estate transactions, family & estate planning, corporate transactions, and asset protection in Paris.'
      : 'Office notarial à Paris Ier : actes authentiques en droit immobilier, droit de la famille, successions, gestion de patrimoine et transmission d’entreprise.',
  };
}

const expertisePoles = [
  {
    key: 'strategie',
    img: '/images/strategie-patrimoine.webp',
    titleFr: 'La stratégie patrimoniale',
    titleEn: 'Wealth Strategy',
    descFr:
      '« Un Patrimoine, Une stratégie »… telle est notre approche du conseil délivré à nos clients. Pour le patrimoine de chacun d\'eux - quelle que soit leur taille ou leur importance - correspond une stratégie qu\'il convient d\'analyser et de mettre en œuvre dans le respect de leurs objectifs.',
    descEn:
      '"One Estate, One Strategy"... this is our approach to advising our clients. For each estate, regardless of size or value, we analyze and implement a custom strategy aligned with personal goals.',
    href: '/expertises/strategie-patrimoniale',
  },
  {
    key: 'patrimoine',
    img: '/images/patrimoine.webp',
    titleFr: 'Le Patrimoine',
    titleEn: 'Estate & Wealth',
    descFr:
      'Qu\'il s\'agisse de le constituer, de le transmettre ou de le protéger, le patrimoine est en constante évolution. Il existe de nombreux outils et techniques qui permettent de le gérer et de le transmettre en préservant son équilibre. Nous construirons avec vous un projet patrimonial sur-mesure et au long-terme.',
    descEn:
      'Whether creating, transferring, or protecting your wealth, an estate is constantly evolving. We build long-term, tailor-made strategies using balanced legal tools.',
    href: '/expertises/patrimoine',
  },
  {
    key: 'entreprise',
    img: '/images/entreprises.jpg',
    titleFr: 'L’Entreprise',
    titleEn: 'Corporate & Business',
    descFr:
      'L\'entreprise est une composante sensible du patrimoine. Les opérations qui la concernent sont toujours particulières, techniques et doivent être structurées avec attention et précision. Nous savons que la volonté d\'entreprendre est avant tout une aventure humaine : le désir de partager une même réussite. Nous vous aiderons à créer, structurer et transmettre votre entreprise …',
    descEn:
      'A business is a sensitive component of wealth requiring precise structuring. Entrepreneurship is a human adventure: we support you in creating, structuring, and transmitting your business.',
    href: '/expertises/entreprise',
  },
  {
    key: 'immobilier',
    img: '/images/immobilier.avif',
    titleFr: 'L’Immobilier',
    titleEn: 'Real Estate',
    descFr:
      'Aurelex Notaires accompagne ses clients dans la réalisation de l\'ensemble de leurs opérations immobilières. Particuliers ou professionnels, nous garantissons pour chaque projet immobilier, un conseil adapté, et des interlocuteurs disponibles dans le contexte d\'un marché où la réactivité est essentielle.',
    descEn:
      'Aurelex Notaires guides clients through all real estate transactions with responsiveness, availability, and tailored counsel for individuals and professionals alike.',
    href: '/expertises/immobilier',
  },
  {
    key: 'famille',
    img: '/images/famille.webp',
    titleFr: 'La Famille',
    titleEn: 'Family & Succession',
    descFr:
      'Officiers ministériels, les notaires d\'Aurelex Notaires vous accompagnent dans tous les moments clefs de la vie de votre famille par un conseil juridique et fiscal adapté à chacune de vos situations. Nous vous aiderons à prendre les bonnes décisions et à rendre vos projets plus sûrs.',
    descEn:
      'As public officers, Aurelex Notaires supports your family through key life events with tailored legal and tax advice to ensure informed and secure decisions.',
    href: '/expertises/famille',
  },
  {
    key: 'financement',
    img: '/images/financement.jpg',
    titleFr: 'Le Financement',
    titleEn: 'Financing & Loans',
    descFr:
      'Aurelex Notaires assiste les établissements financiers, investisseurs et entrepreneurs dans leurs projets de financement professionnels et personnels (crédits structurés, crédit-baux, crédits professionnels…).',
    descEn:
      'Aurelex Notaires assists financial institutions, investors, and entrepreneurs with personal and professional financing projects (structured loans, leasing, commercial credit).',
    href: '/expertises/financement',
  },
];

const saleItems = [
  {
    key: 'appartement-mers',
    img: '/images/appartement-effet-mers.jpg',
    tagFr: 'Immobilier · Mers-les-Bains',
    tagEn: 'Real Estate · Mers-les-Bains',
    titleFr: 'Appartement L’Effet Mers',
    titleEn: 'L’Effet Mers Apartment',
    descFr:
      'Appartement l’effet Mers se trouve à Mers-les-Bains, à respectivement 400 mètres, 35 km et 35 km de ces lieux d’intérêt : Plage de Mers-les-Bains, Gare de Dieppe et Casino de Dieppe.',
    descEn:
      'L’Effet Mers apartment is located in Mers-les-Bains, 400 m from Mers-les-Bains Beach and 35 km from Dieppe Train Station and Dieppe Casino.',
    priceFr: '245 000 €',
    priceEn: '€245,000',
  },
  {
    key: 'maison-boulazac',
    img: '/images/maison.jpg',
    tagFr: 'Immobilier · Boulazac (24750)',
    tagEn: 'Real Estate · Boulazac (24750)',
    titleFr: 'Maison 8 pièces · 116 m² à Boulazac',
    titleEn: '8-Room House · 116 m² in Boulazac',
    descFr:
      'À 5 min de Périgueux (secteur Barnabé) : maison de 116 m², 8 pièces, 3 chambres, salon lumineux, cuisine aménagée. Jardin intime de 80 m² avec petite piscine, garage, aucun travaux à prévoir (2 586 €/m²).',
    descEn:
      '5 min from Périgueux (Barnabé): 116 m² house, 8 rooms, 3 bedrooms, bright living room, fitted kitchen. Private 80 m² garden with small pool, garage, move-in ready (€2,586/m²).',
    priceFr: '300 000 €',
    priceEn: '€300,000',
  },
  {
    key: 'terrain-alleriot',
    img: '/images/terrain.jpg',
    tagFr: 'Foncier · Commune d’Allériot',
    tagEn: 'Land · Allériot',
    titleFr: 'ALLERIOT « Rue de l’Étang Bonnot » – Dernier Terrain',
    titleEn: 'ALLERIOT “Rue de l’Étang Bonnot” – Last Plot',
    descFr:
      'ALLERIOT « Rue de l’Étang Bonnot » – DERNIER TERRAIN. Commune d’Allériot — Terrain à Bâtir.',
    descEn:
      'ALLERIOT “Rue de l’Étang Bonnot” – LAST PLOT. Municipality of Allériot — Building plot.',
    priceFr: '69 000 €',
    priceEn: '€69,000',
  },
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const tHero = await getTranslations('hero');
  const tAbout = await getTranslations('about');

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
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-32 pb-24 lg:pt-36 lg:pb-28">
        <HeroBackgroundCarousel />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <TypingTitle
            phrases={
              isEn
                ? [
                    'Listen, advise, secure',
                    'Protect today, pass on tomorrow',
                    'A notary close to you, deeds that endure',
                  ]
                : [
                    'Écouter, conseiller, sécuriser',
                    'Protéger aujourd’hui, transmettre demain',
                    'Un notaire proche de vous, des actes qui durent',
                  ]
            }
            className="font-serif text-[2.45rem] sm:text-[3.9rem] lg:text-[4.875rem] font-bold tracking-tight text-white leading-[1.15] min-h-[2.3em] text-center max-w-6xl mx-auto mb-10 sm:mb-12 lg:mb-14"
          />

          <div className="max-w-2xl space-y-7 sm:space-y-8">
            <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-white/95 leading-[1.35]">
              {tHero('title')}
            </p>

            <p className="text-sm sm:text-base text-slate-200/90 max-w-xl leading-relaxed">
              {isEn
                ? 'Office notarial at Place Vendôme in Paris. We assist individuals and businesses with real estate deeds, family law, and wealth structuring, in person or by video conference.'
                : 'Office notarial place Vendôme à Paris. Nous accompagnons particuliers et entreprises en droit immobilier, famille et patrimoine, à l’étude ou en visioconférence.'}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-4">
              <Link
                href="/rendez-vous"
                className="inline-flex items-center gap-2 bg-[#D4B483] hover:bg-[#c5a065] text-slate-950 font-bold px-7 py-3.5 rounded-full text-xs uppercase tracking-wider shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.96]"
              >
                <span>{tHero('ctaAppointment')}</span>
              </Link>

              <Link
                href="/etude"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-full text-xs uppercase tracking-wider border border-white/30 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.96]"
              >
                <span>{isEn ? 'Discover the firm' : 'Découvrir l’étude'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRÉSENTATION DE L'ÉTUDE ── */}
      <section className="py-20 lg:py-28 bg-paper border-t border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                {isEn ? '18, Place Vendôme · Paris Ier' : '18, Place Vendôme · Paris Ier'}
              </p>

              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-ink leading-[1.12] tracking-tight">
                {isEn ? 'Welcome to the Office' : 'Bienvenue à l’office'}
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base text-ink-muted leading-[1.75]">
                <p>
                  {isEn
                    ? 'Located at 18 Place Vendôme in Paris, Aurelex Notaires brings together Maître Alexandre de Saint-Germain, Maître Éléonore Vaneau-Rocher, and their legal clerks. We advise individuals, families, and business owners at every stage of their real estate, family, and wealth projects.'
                    : 'Installée au 18, Place Vendôme à Paris, l’étude réunit Maître Alexandre de Saint-Germain, Maître Éléonore Vaneau-Rocher et leurs collaborateurs. Nous accompagnons particuliers, familles et dirigeants dans leurs projets immobiliers, familiaux et patrimoniaux.'}
                </p>
                <p>
                  {isEn
                    ? 'As public officers appointed by the Minister of Justice, we give your deeds a certain date, evidential weight, and enforceable authority. Before every signing, we take the time to listen and explain each commitment clearly.'
                    : 'Officiers publics nommés par le garde des Sceaux, nos notaires donnent à vos actes date certaine, valeur probante et force exécutoire. Avant chaque signature, nous prenons le temps d’écouter votre situation et de vous expliquer clairement vos engagements.'}
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/etude"
                  className="inline-flex items-center gap-2.5 border border-ink text-ink hover:bg-ink hover:text-white px-6 py-3 rounded-[2px] text-[11.5px] font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  <span>{isEn ? 'Discover the office' : 'Découvrir l’office'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[2px] border border-line bg-paper-surface">
                <Image
                  src="/images/etudes-notariales.jpg"
                  alt={isEn ? 'Notarial deed signing at Aurelex Notaires Paris' : 'Signature d’acte au sein de l’office Aurelex Notaires à Paris'}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <p className="text-[11.5px] text-ink-muted flex justify-between">
                <span>{isEn ? 'In-person or video consultations' : 'Accueil à l’étude ou en visioconférence'}</span>
                <span>{isEn ? 'Mon – Fri · 9:00 AM – 7:00 PM' : 'Lun – Ven · 9h00 – 19h00'}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── NOTRE EXPERTISE ── */}
      <section className="py-20 lg:py-28 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-line">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                {isEn ? 'Poles of Competence' : 'Nos Pôles de Compétences'}
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink tracking-tight">
                {isEn ? 'Our Expertise' : 'Notre expertise'}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl lg:ml-auto">
                {isEn
                  ? 'The expertise and know-how of Aurelex Notaires team combine across six core areas of competence.'
                  : 'L’expertise et le savoir-faire des Notaires et collaborateurs d’Aurelex Notaires se conjuguent en six principaux pôles de compétences.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {expertisePoles.map((pole, idx) => {
              const revealVariant =
                idx % 3 === 0 ? 'glide-left' : idx % 3 === 2 ? 'glide-right' : 'card';
              return (
                <ScrollReveal
                  key={pole.key}
                  variant={revealVariant}
                  delay={idx * 90}
                  duration={0.75}
                  once={false}
                >
                  <article className="group flex flex-col h-full">
                    <Link
                      href={pole.href}
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-line bg-paper-surface block"
                    >
                      <Image
                        src={pole.img}
                        alt={isEn ? pole.titleEn : pole.titleFr}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="pt-5 flex-1 flex flex-col">
                      <h3 className="font-serif text-2xl font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
                        <Link href={pole.href}>
                          {isEn ? pole.titleEn : pole.titleFr}
                        </Link>
                      </h3>

                      <p className="mt-2.5 text-[14px] text-ink-muted leading-relaxed flex-1">
                        {isEn ? pole.descEn : pole.descFr}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── NOS BIENS EN VENTES ── */}
      <section className="py-20 lg:py-24 bg-paper border-t border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-line">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                {isEn ? 'Notarial Negotiation' : 'Négociation Notariale'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink tracking-tight">
                {isEn ? 'Properties for Sale' : 'Nos biens en Ventes'}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl lg:ml-auto">
                {isEn
                  ? 'Selected real estate and assets offered for sale with the legal security of our notarial office.'
                  : 'Sélection de biens immobiliers et mobiliers proposés à la vente sous l’accompagnement juridique de l’étude.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {saleItems.map((item, idx) => (
              <ScrollReveal
                key={item.key}
                variant="focus"
                delay={idx * 140}
                duration={0.85}
                once={false}
                className="h-full"
              >
                <article className="group flex flex-col h-full bg-white border border-line rounded-[2px] overflow-hidden">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-surface border-b border-line">
                    <Image
                      src={item.img}
                      alt={isEn ? item.titleEn : item.titleFr}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      {isEn ? item.tagEn : item.tagFr}
                    </span>

                    <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-ink leading-snug">
                      {isEn ? item.titleEn : item.titleFr}
                    </h3>

                    <p className="mt-3 text-[13.5px] text-ink-muted leading-relaxed flex-1">
                      {isEn ? item.descEn : item.descFr}
                    </p>

                    <div className="mt-5 pt-4 border-t border-line flex items-baseline justify-between gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                        {isEn ? 'Price' : 'Prix'}
                      </span>
                      <span className="font-serif text-xl font-semibold text-ink tabular-nums">
                        {isEn ? item.priceEn : item.priceFr}
                      </span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="pt-2 text-center">
            <Link
              href="/expertises#immobilier"
              className="inline-flex items-center gap-2.5 bg-ink hover:bg-info text-white px-7 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <span>{isEn ? 'View more listings' : "Voir plus d'articles"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── LES LIENS UTILES ── */}
      <section className="py-20 lg:py-24 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-line">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                {isEn ? 'Official Resources' : 'Ressources Officielles'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink tracking-tight">
                {isEn ? 'Useful Links' : 'Les liens utiles'}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl lg:ml-auto">
                {isEn
                  ? 'Direct links to French public services, official registries, property databases, and notarial media.'
                  : 'Accès direct aux services publics français, registres officiels, bases foncières et médias notariaux.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 border-t border-line">
            {OFFICIAL_LINKS.map((link, idx) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-6 border-b border-line hover:border-ink/40 transition-colors flex items-start justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent">
                    <span>{link.category}</span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
                    {isEn ? link.labelEn : link.labelFr}
                  </h3>

                  <p className="text-[13.5px] text-ink-muted leading-relaxed max-w-lg">
                    {isEn ? link.descEn : link.descFr}
                  </p>
                </div>

                <span className="mt-1 p-2 rounded-full border border-line text-ink-muted group-hover:border-accent group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0">
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>

          <div className="pt-2 text-center">
            <Link
              href="/outils"
              className="inline-flex items-center gap-2.5 bg-ink hover:bg-info text-white px-7 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <span>{isEn ? 'View all tools & links' : 'Découvrir tous les outils et liens'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
