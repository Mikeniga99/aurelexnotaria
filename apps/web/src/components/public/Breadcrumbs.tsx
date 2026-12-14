'use client';

import React from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  locale: localeProp,
  className = '',
}: {
  items: BreadcrumbItem[];
  locale?: string;
  className?: string;
}) {
  const activeLocale = useLocale();
  const locale = localeProp || activeLocale || 'fr';
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aurelexnotaria.vercel.app';
  const allItems: BreadcrumbItem[] = [
    { label: locale === 'en' ? 'Home' : 'Accueil', href: '/' },
    ...items,
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: allItems.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href
        ? { item: `${baseUrl}/${locale}${item.href === '/' ? '' : item.href}` }
        : {}),
    })),
  };

  return (
    <nav
      aria-label={locale === 'en' ? 'Breadcrumb' : "Fil d'Ariane"}
      className={`flex items-center flex-wrap gap-1.5 text-xs ${className}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {allItems.map((item, idx) => {
        const isLast = idx === allItems.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-[#0B1938] font-medium transition-colors"
              >
                {idx === 0 && <Home className="w-3.5 h-3.5" />}
                <span>{item.label}</span>
              </Link>
            ) : (
              <span className="text-slate-900 font-semibold" aria-current="page">
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
