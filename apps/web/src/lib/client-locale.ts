'use client';

export type AppLocale = 'fr' | 'en';

export function detectClientLocale(queryLang?: string | null): AppLocale {
  if (queryLang === 'en' || queryLang === 'fr') return queryLang;

  if (typeof document !== 'undefined') {
    const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=(fr|en)(?:;|$)/);
    if (match?.[1] === 'en' || match?.[1] === 'fr') {
      return match[1];
    }
  }

  if (typeof navigator !== 'undefined') {
    const lang = (navigator.language || '').toLowerCase();
    if (lang.startsWith('en')) return 'en';
  }

  return 'fr';
}

export function persistLocaleCookie(locale: AppLocale) {
  if (typeof document !== 'undefined') {
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  }
}
