import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { Calendar, ArrowRight, Clock } from 'lucide-react';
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
    title: isEn ? 'Insights & Legal Guides' : 'Actualités & Guides Notariaux',
    description: isEn
      ? 'Notarial analyses on real estate, estate planning, inheritance, and corporate tax.'
      : 'Analyses juridiques et guides pratiques des notaires Aurelex sur l’immobilier, la famille, les successions et la fiscalité.',
    alternates: { canonical: `/${locale}/actualites`, languages: { fr: '/fr/actualites', en: '/en/actualites' } },
  };
}

export const FALLBACK_ARTICLES = [
  {
    slug: 'reforme-loi-finances-donation-partage',
    category: 'Fiscalité & Famille',
    title: "Loi de finances : les atouts de l'anticipation par la donation-partage",
    excerpt:
      "La donation-partage permet de figer la valeur des biens transmis et d'éviter les conflits liquidatifs entre héritiers tout en mobilisant les abattements renouvelables tous les 15 ans.",
    content:
      "La donation-partage constitue l'un des instruments les plus sécurisants du droit civil français pour organiser la transmission de son patrimoine de son vivant.\n\nContrairement à une donation simple, dont la valeur est réévaluée au jour du décès lors du règlement de la succession, la donation-partage fige la valeur des biens au jour de l'acte dès lors que tous les enfants y concourent.\n\nSur le plan fiscal, elle permet d'utiliser l'abattement légal de 100 000 € par parent et par enfant, renouvelable tous les 15 ans, tout en préservant l'équilibre familial.",
    date: '14 novembre 2026',
    readTime: '6',
    img: '/images/domaine_famille.jpg',
  },
  {
    slug: 'securiser-acquisition-immobiliere-vefa',
    category: 'Droit Immobilier',
    title: "Acheter sur plan (VEFA) : les garanties légales de l'acte notarié",
    excerpt:
      "De la garantie financière d'achèvement à la garantie décennale, comment l'acte authentique encadre les appels de fonds et protège l'acquéreur.",
    content:
      "La vente en l'état futur d'achèvement (VEFA) obéit à un cadre juridique protecteur contrôlé par le notaire avant la signature de l'acte authentique.\n\nL'office vérifie l'existence de la garantie financière d'achèvement (GFA), la conformité du calendrier d'appels de fonds aux plafonds légaux, ainsi que les assurances construction obligatoires (dommages-ouvrage et décennale).",
    date: '02 novembre 2026',
    readTime: '5',
    img: '/images/domaine_immobilier.jpg',
  },
  {
    slug: 'pacte-dutreil-transmission-entreprise',
    category: 'Droit des Affaires',
    title: "Pacte Dutreil : transmettre votre entreprise avec 75 % d'abattement fiscal",
    excerpt:
      "Analyse pratique des engagements collectif et individuel de conservation pour préserver l'intégrité d'une entreprise familiale.",
    content:
      "Le dispositif Dutreil (article 787 B du CGI) permet d'exonérer de droits de mutation à titre gratuit, à concurrence de 75 % de leur valeur, les transmissions de titres de sociétés exerçant une activité opérationnelle.\n\nLe respect rigoureux des durées d'engagement collectif (2 ans) puis individuel (4 ans), ainsi que l'exercice d'une fonction de direction, conditionnent la pérennité de l'avantage fiscal.",
    date: '24 octobre 2026',
    readTime: '8',
    img: '/images/domaine_entreprise.jpg',
  },
  {
    slug: 'mandat-protection-future',
    category: 'Droit Civil & Personnes',
    title: 'Le mandat de protection future notarié : anticiper sans tutelle judiciaire',
    excerpt:
      "Cet acte authentique permet d'organiser à l'avance sa protection personnelle et la gestion de son patrimoine.",
    content:
      "Établi par acte authentique devant notaire, le mandat de protection future confère au mandataire des pouvoirs étendus, incluant la gestion patrimoniale et le contrôle annuel des comptes par l'office notarial, tout en évitant le recours à une mesure judiciaire lourde.",
    date: '10 octobre 2026',
    readTime: '4',
    img: '/images/domaine_international.jpg',
  },
];

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';

  let articles = FALLBACK_ARTICLES;

  try {
    const dbArticles = await prisma.article.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        category: { include: { translations: true } },
        translations: true,
      },
    });

    const published = dbArticles
      .map((a) => {
        const tr =
          a.translations.find((t) => t.locale === locale && t.status === 'PUBLISHED') ||
          a.translations.find((t) => t.status === 'PUBLISHED');
        if (!tr) return null;
        const catTr =
          a.category?.translations.find((c) => c.locale === locale) ||
          a.category?.translations[0];
        const wordCount = (tr.content || '').split(/\s+/).filter(Boolean).length;
        const mins = Math.max(2, Math.round(wordCount / 180));
        return {
          slug: tr.slug,
          category: catTr?.name || (isEn ? 'Notarial Law' : 'Droit Notarial'),
          title: tr.title,
          excerpt: tr.excerpt || tr.content.slice(0, 160),
          content: tr.content,
          date: new Date(tr.publishedAt || a.createdAt).toLocaleDateString(
            isEn ? 'en-US' : 'fr-FR',
            { day: '2-digit', month: 'long', year: 'numeric' }
          ),
          readTime: String(mins),
          img: a.coverImage || '/images/domaine_entreprise.jpg',
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (published.length > 0) {
      articles = published;
    }
  } catch {
    // Fallback to static articles if DB is temporarily unreachable
  }

  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden flex flex-col justify-center bg-[#060D1F]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/domaine_entreprise.jpg"
            alt="Actualités juridiques Aurelex Notaires"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060D1F]/92 via-[#060D1F]/80 to-[#060D1F]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060D1F] via-transparent to-black/40" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-5">
          <ScrollReveal variant="title" delay={60}>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              {isEn ? 'Insights & Notarial Guides' : 'Actualités & Guides Notariaux'}
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="focus" delay={120}>
            <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed font-normal">
              {isEn
                ? 'Our notaries analyze legislative, tax, and case-law developments to inform your estate decisions.'
                : 'Les notaires de l’étude Aurelex analysent les évolutions législatives, fiscales et jurisprudentielles pour éclairer vos décisions patrimoniales.'}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <Breadcrumbs locale={locale} items={[{ label: isEn ? 'Insights' : 'Actualités' }]} />
          <ScrollReveal variant="eyebrow" delay={40}>
            <div className="inline-flex items-center gap-2 bg-[#F9F5EE] text-[#0B1938] border border-[#D4B483]/50 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-8">
              <span>{isEn ? 'Featured Publication' : 'Publication à la Une'}</span>
            </div>
          </ScrollReveal>

          <article className="bg-white rounded-3xl grid grid-cols-1 lg:grid-cols-12 border border-slate-200 shadow-sm overflow-hidden">
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full">
              <Image src={featured.img} alt={featured.title} fill className="object-cover" />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
                <span className="bg-[#F9F5EE] text-[#0B1938] border border-[#D4B483]/40 px-3 py-1 rounded-full font-bold">
                  {featured.category}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#B08D55]" />
                  {featured.readTime} min
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#B08D55]" />
                  {featured.date}
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 leading-snug">
                {featured.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                {featured.excerpt}
              </p>

              <div className="pt-2">
                <Link
                  href={`/actualites/${featured.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white bg-[#0B1938] hover:bg-[#060D1F] px-6 py-3 rounded-full shadow-sm transition-all hover:-translate-y-0.5 active:scale-[0.96]"
                >
                  <span>{isEn ? 'Read full analysis' : 'Lire l’analyse complète'}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4B483]" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {rest.length > 0 && (
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
            <div className="inline-flex items-center gap-2 bg-[#F9F5EE] text-[#0B1938] border border-[#D4B483]/50 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <span>{isEn ? 'Latest publications' : 'Dernières publications de l’étude'}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {rest.map((item, idx) => (
                <ScrollReveal key={item.slug} variant="card" delay={idx * 50} className="h-full">
                  <article className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
                    <div className="relative h-48 overflow-hidden">
                      <Image src={item.img} alt={item.title} fill className="object-cover" />
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/95 backdrop-blur-md rounded-full px-3 py-1 text-xs font-bold text-[#0B1938] uppercase tracking-wider border border-slate-200 shadow-xs">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#B08D55]" /> {item.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#B08D55]" /> {item.readTime} min
                          </span>
                        </div>
                        <h3 className="font-serif text-xl font-bold text-slate-950 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed line-clamp-3">
                          {item.excerpt}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100">
                        <Link
                          href={`/actualites/${item.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1938] hover:text-blue-700 uppercase tracking-wider transition-colors"
                        >
                          <span>{isEn ? 'Read article' : 'Lire l’article'}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#B08D55]" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
