import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';
import { prisma } from '@/lib/prisma';
import { FALLBACK_ARTICLES } from '@/data/actualites';

export const dynamic = 'force-dynamic';

async function getArticleBySlug(slug: string, locale: string) {
  try {
    const tr = await prisma.articleTranslation.findFirst({
      where: { slug, status: 'PUBLISHED' },
      include: {
        article: {
          include: {
            category: { include: { translations: true } },
          },
        },
      },
    });
    if (tr) {
      const catTr =
        tr.article.category?.translations.find((c) => c.locale === locale) ||
        tr.article.category?.translations[0];
      const wordCount = (tr.content || '').split(/\s+/).filter(Boolean).length;
      return {
        slug: tr.slug,
        category: catTr?.name || 'Droit Notarial',
        title: tr.title,
        excerpt: tr.excerpt || '',
        content: tr.content,
        date: new Date(tr.publishedAt || tr.createdAt).toLocaleDateString(
          locale === 'en' ? 'en-US' : 'fr-FR',
          { day: '2-digit', month: 'long', year: 'numeric' }
        ),
        readTime: String(Math.max(2, Math.round(wordCount / 180))),
        img: tr.article.coverImage || '/images/domaine_entreprise.jpg',
      };
    }
  } catch {
    // Fallback below
  }

  return FALLBACK_ARTICLES.find((a) => a.slug === slug) || null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = await getArticleBySlug(slug, locale);
  if (!article) return { title: 'Article' };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const isEn = locale === 'en';
  const article = await getArticleBySlug(slug, locale);
  if (!article) notFound();

  const paragraphs = article.content.split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="bg-[#F8FAFC] text-slate-900 pt-32 pb-20">
      <article className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: isEn ? 'Insights' : 'Actualités', href: '/actualites' },
            { label: article.title },
          ]}
        />
        <Link
          href="/actualites"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#0B1938] hover:text-blue-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEn ? 'Back to publications' : 'Retour aux publications'}</span>
        </Link>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600">
            <span className="bg-[#F9F5EE] text-[#0B1938] border border-[#D4B483]/50 px-3 py-1 rounded-full font-bold">
              {article.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#B08D55]" />
              {article.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#B08D55]" />
              {article.readTime} min
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950 leading-tight">
            {article.title}
          </h1>
        </div>

        <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
          <Image src={article.img} alt={article.title} fill className="object-cover" priority />
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
