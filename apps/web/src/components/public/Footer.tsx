'use client';

import React from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations, useLocale } from 'next-intl';
import { Phone, Mail, MapPin, Facebook, Linkedin, Youtube, Instagram, ShieldCheck } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tContact = useTranslations('contact');
  const locale = useLocale();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const homeUrl = `/${locale}`;
    if (
      window.location.pathname === homeUrl ||
      window.location.pathname === '/' ||
      window.location.pathname === `${homeUrl}/`
    ) {
      window.location.reload();
    } else {
      window.location.href = homeUrl;
    }
  };

  return (
    <footer className="bg-[#050B18] text-white border-t border-white/10">
      {/* ── Zone Principale du Footer ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Colonne 1 : Identité & Slogan officiel */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href={`/${locale}`}
              onClick={handleLogoClick}
              className="inline-flex items-center gap-3.5 group cursor-pointer"
              title="Accueil Aurelex Notaire (Actualiser)"
            >
              <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-lg border border-[#D4B483]/50 group-hover:border-[#D4B483] transition-colors shrink-0 bg-white/95 p-0.5">
                <Image
                  src="/images/favicon.png"
                  alt="Aurelex Notaire"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-white leading-tight uppercase group-hover:text-[#D4B483] transition-colors">
                  Aurelex
                </span>
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4B483] font-bold">
                  Notaire
                </span>
              </div>
            </a>

            <p className="text-sm text-slate-300 font-normal leading-relaxed max-w-sm">
              {t('tagline')}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4B483]" />
              <span>Office Notarial · Paris Ier</span>
            </div>
          </div>

          {/* Colonne 2 : Liens de navigation centraux */}
          <div className="lg:col-span-4 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#D4B483]">
              {t('quickLinks')}
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-1 gap-3 text-xs font-medium text-slate-300">
              <li>
                <Link href="/etude" className="hover:text-[#D4B483] transition-colors py-0.5 inline-block">
                  {tNav('about')}
                </Link>
              </li>
              <li>
                <Link href="/expertises" className="hover:text-[#D4B483] transition-colors py-0.5 inline-block">
                  {tNav('expertises')}
                </Link>
              </li>
              <li>
                <Link href="/actualites" className="hover:text-[#D4B483] transition-colors py-0.5 inline-block">
                  {tNav('news')}
                </Link>
              </li>
              <li>
                <Link href="/#simulateur" className="hover:text-[#D4B483] transition-colors py-0.5 inline-block">
                  {tNav('simulator')}
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#D4B483] transition-colors py-0.5 inline-block">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D4B483] transition-colors py-0.5 inline-block">
                  {tNav('contact')}
                </Link>
              </li>
              <li>
                <Link href="/rendez-vous" className="hover:text-[#D4B483] transition-colors py-0.5 inline-block">
                  {tNav('appointment')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Coordonnées & Réseaux sociaux */}
          <div className="lg:col-span-4 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#D4B483]">
              {t('contactAccess')}
            </div>
            <ul className="space-y-3.5 text-xs text-slate-300">
              <li>
                <a
                  href="tel:+33142685000"
                  className="inline-flex items-center gap-3 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#D4B483] group-hover:border-[#D4B483]/50 transition-colors shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="font-semibold text-slate-200 group-hover:text-white">{tContact('phone')}</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@aurelex-notaires.fr"
                  className="inline-flex items-center gap-3 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#D4B483] group-hover:border-[#D4B483]/50 transition-colors shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-slate-300 group-hover:text-white">{tContact('email')}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#D4B483] shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-slate-300 leading-relaxed pt-1">{tContact('address')}</span>
              </li>
            </ul>

            {/* Réseaux sociaux */}
            <div className="flex items-center gap-3 pt-3">
              <a
                href="https://www.facebook.com/share/1MQyhaPQRG/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4B483] border border-white/10 hover:border-[#D4B483] text-slate-300 hover:text-slate-950 flex items-center justify-center transition-all text-xs"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://fr.linkedin.com/company/notaires-de-france"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4B483] border border-white/10 hover:border-[#D4B483] text-slate-300 hover:text-slate-950 flex items-center justify-center transition-all text-xs"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/Notaires_CSN?fbclid=IwVERDUAWH6C1leHRuA2FlbQIxMABwZG9mAWZkaWQWUT1WMwTRYEYLsJfb2ZRq5X_SJd6JMnNydGMGYXBwX2lkCjY2Mjg1NjgzNzkAAR_rw6ny9ZkWOiR4DmD8F12ZrSK6g-zgnYSx3A7GYL4gNMpYHs0TfrWSCz_VQQ_aem_U4c5AFktSCWI5D-Jaiq9Nw"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4B483] border border-white/10 hover:border-[#D4B483] text-slate-300 hover:text-slate-950 flex items-center justify-center transition-all text-xs"
                aria-label="X"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/user/NotairesdeFrance1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4B483] border border-white/10 hover:border-[#D4B483] text-slate-300 hover:text-slate-950 flex items-center justify-center transition-all text-xs"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/notairesdefrance_?gwpx=MTdwb3NhcjJlcTZ1bw=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4B483] border border-white/10 hover:border-[#D4B483] text-slate-300 hover:text-slate-950 flex items-center justify-center transition-all text-xs"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ── Barre Basse de Copyright & Liens Légaux ── */}
      <div className="border-t border-white/10 bg-[#030712] pt-8 pb-32 lg:pb-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Copyright */}
          <p className="text-xs text-slate-400 text-center md:text-left font-normal order-2 md:order-1">
            {t('copyright')}
          </p>

          {/* Liens légaux parfaitement alignés sur une seule ligne */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400 order-1 md:order-2">
            <Link href="/mentions-legales" className="hover:text-[#D4B483] transition-colors whitespace-nowrap">
              {t('legalNotice')}
            </Link>
            <span className="text-slate-600">·</span>
            <Link href="/confidentialite" className="hover:text-[#D4B483] transition-colors whitespace-nowrap">
              {t('privacyPolicy')}
            </Link>
            <span className="text-slate-600">·</span>
            <Link href="/equipe" className="hover:text-[#D4B483] transition-colors whitespace-nowrap">
              {t('sitemap')}
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}
