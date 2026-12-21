'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Search, X, ArrowRight, Calculator, FileText, Scale, HelpCircle, Calendar } from 'lucide-react';

interface SearchItem {
  title: string;
  category: string;
  href: string;
  keywords: string;
  kind: 'expertise' | 'tool' | 'guide' | 'faq';
}

export function QuickSearchModal({
  isOpen,
  onClose,
  locale,
}: {
  isOpen: boolean;
  onClose: () => void;
  locale: string;
}) {
  const [query, setQuery] = useState('');
  const isEn = locale === 'en';

  const items: SearchItem[] = useMemo(
    () => [
      {
        title: isEn ? 'Real Estate Law & Authentic Deeds' : 'Droit Immobilier & Actes Authentiques',
        category: isEn ? 'Practice Area' : 'Expertise',
        href: `/${locale}/expertises/immobilier`,
        keywords: 'achat vente compromis promesse veFA bail hypotheque immobilier',
        kind: 'expertise',
      },
      {
        title: isEn ? 'Family Law, Gifts & Inheritance' : 'Famille, Successions & Transmission',
        category: isEn ? 'Practice Area' : 'Expertise',
        href: `/${locale}/expertises/famille`,
        keywords: 'mariage pacs donation succession testament heritage famille',
        kind: 'expertise',
      },
      {
        title: isEn ? 'Corporate Law & Dutreil Pact' : 'Droit des Affaires & Sociétés',
        category: isEn ? 'Practice Area' : 'Expertise',
        href: `/${locale}/expertises/entreprise`,
        keywords: 'entreprise societe sci sas dutreil cession fonds commerce',
        kind: 'expertise',
      },
      {
        title: isEn ? 'Tax & Wealth Strategy' : 'Fiscalité & Stratégie Patrimoniale',
        category: isEn ? 'Practice Area' : 'Expertise',
        href: `/${locale}/expertises/patrimoine`,
        keywords: 'patrimoine ifi demembrement assurance vie fiscalite',
        kind: 'expertise',
      },
      {
        title: isEn ? 'Notarial Fee & Inheritance Tax Calculators' : 'Simulateurs : Frais de notaire & Droits de succession',
        category: isEn ? 'Simulator' : 'Simulateur',
        href: `/${locale}/#simulateur`,
        keywords: 'calculateur simulateur frais notaire droits succession donation',
        kind: 'tool',
      },
      {
        title: isEn ? 'Prepare Your Appointment (Document Checklist)' : 'Préparer votre rendez-vous (Pièces à fournir)',
        category: isEn ? 'Checklist' : 'Démarches',
        href: `/${locale}/#preparer-rdv`,
        keywords: 'pieces justificatifs dossier cni passeport espace client ged',
        kind: 'guide',
      },
      {
        title: isEn ? 'Frequently Asked Questions (FAQ)' : 'Questions fréquentes (FAQ)',
        category: 'FAQ',
        href: `/${locale}/#faq`,
        keywords: 'faq delai procuration signature distance tarif cout question',
        kind: 'faq',
      },
      {
        title: isEn ? 'Book an Appointment' : 'Prendre rendez-vous en ligne',
        category: isEn ? 'Action' : 'Rendez-vous',
        href: `/${locale}/rendez-vous`,
        keywords: 'rdv rendez-vous consultation visio etude',
        kind: 'tool',
      },
      {
        title: isEn ? 'Insights & Notarial Guides' : 'Actualités & Guides Notariaux',
        category: isEn ? 'Guides' : 'Actualités',
        href: `/${locale}/actualites`,
        keywords: 'articles guides loi finances veFA dutreil mandat protection',
        kind: 'guide',
      },
    ],
    [locale, isEn]
  );

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.keywords.includes(q)
      )
    : items;

  const getIcon = (kind: SearchItem['kind']) => {
    switch (kind) {
      case 'tool':
        return <Calculator className="w-4 h-4 text-[#8A6D3B]" />;
      case 'faq':
        return <HelpCircle className="w-4 h-4 text-[#8A6D3B]" />;
      case 'guide':
        return <FileText className="w-4 h-4 text-[#8A6D3B]" />;
      default:
        return <Scale className="w-4 h-4 text-[#8A6D3B]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-[#060D1F]/70 backdrop-blur-sm flex items-start justify-center pt-20 sm:pt-28 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Quick search' : 'Recherche rapide'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isEn
                ? 'Search practice areas, calculators, FAQ, checklists...'
                : 'Rechercher une expertise, un simulateur, une question FAQ...'
            }
            className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label={isEn ? 'Close search' : 'Fermer la recherche'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">
              {isEn ? 'No matching results.' : 'Aucun résultat pour cette recherche.'}
            </div>
          ) : (
            filtered.map((item) => (
              <a
                key={item.href + item.title}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#F9F5EE] flex items-center justify-center shrink-0">
                    {getIcon(item.kind)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate group-hover:text-blue-700">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500">{item.category}</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#0B1938] shrink-0" />
              </a>
            ))
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>{isEn ? 'Press Esc to close' : 'Appuyez sur Échap pour fermer'}</span>
          <a
            href={`/${locale}/rendez-vous`}
            onClick={onClose}
            className="inline-flex items-center gap-1 font-semibold text-[#0B1938] hover:underline"
          >
            <Calendar className="w-3.5 h-3.5 text-[#8A6D3B]" />
            <span>{isEn ? 'Book consultation' : 'Prendre rendez-vous'}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
