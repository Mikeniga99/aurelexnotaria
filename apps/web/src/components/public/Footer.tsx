'use client';

import React from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations, useLocale } from 'next-intl';
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Linkedin,
  Youtube,
  Instagram,
  ExternalLink,
  ChevronUp,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '@/data/outils';

export function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tContact = useTranslations('contact');
  const locale = useLocale();
  const isEn = locale === 'en';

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

  const handleScrollTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const headingClass =
    'text-[13px] font-semibold uppercase tracking-[0.12em] text-paper';
  const listLinkClass =
    'inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 sm:py-1 text-[13.5px] leading-snug text-paper/85 hover:text-paper underline-offset-4 hover:underline decoration-paper/45 transition-colors duration-150';

  const serviceItems = [
    { href: '/rendez-vous', label: isEn ? 'Online appointment booking' : 'Prise de rendez-vous en ligne', external: false },
    { href: '/outils/calculs', label: isEn ? 'Notarial fee calculator' : 'Simulateur de frais', external: false },
    { href: '/outils/telechargements', label: isEn ? 'Document checklists' : 'Téléchargements utiles', external: false },
    { href: '/outils/dossiers-thematiques', label: isEn ? 'Thematic legal guides' : 'Dossiers thématiques', external: false },
    { href: '/outils/politique-tarifaire', label: isEn ? 'Statutory fee schedule' : 'Politique tarifaire', external: false },
    { href: '/outils/satisfaction-client', label: isEn ? 'Client satisfaction' : 'Satisfaction client', external: false },
    { href: `/espace-client?lang=${locale}`, label: isEn ? 'Client portal' : 'Espace client', external: true },
  ];

  const officeItems = [
    { href: '/etude', label: isEn ? 'About the firm' : tNav('about') },
    { href: '/equipe', label: tNav('team') },
    { href: '/actualites', label: tNav('news') },
  ];

  const socials = [
    {
      href: 'https://www.facebook.com/share/1MQyhaPQRG/?mibextid=wwXIfr',
      label: 'Facebook',
      icon: Facebook,
    },
    {
      href: 'https://fr.linkedin.com/company/notaires-de-france',
      label: 'LinkedIn',
      icon: Linkedin,
    },
    {
      href: 'https://www.youtube.com/user/NotairesdeFrance1',
      label: 'YouTube',
      icon: Youtube,
    },
    {
      href: 'https://www.instagram.com/notairesdefrance_?gwpx=MTdwb3NhcjJlcTZ1bw==',
      label: 'Instagram',
      icon: Instagram,
    },
  ];

  return (
    <footer className="relative bg-ink-deep text-paper overflow-hidden">
      {/* Photographie institutionnelle (panonceau notarial) voilée pour le contraste AA */}
      <Image
        src="/images/accueil-hero-2.jpeg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-[0.22] pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink-deep/85 to-ink-deep/95 pointer-events-none"
      />

      {/* Micro-accent signature : filet bordeaux de 2px */}
      <div className="relative z-10 h-[2px] bg-accent" aria-hidden="true" />

      {/* Corps principal : 4 colonnes institutionnelles */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-10 md:pt-16 md:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-10 items-start">
          {/* Colonne 1 : Identité, sceaux officiels & réseaux */}
          <div className="lg:col-span-3 space-y-6">
            <a
              href={`/${locale}`}
              onClick={handleLogoClick}
              className="inline-flex items-center gap-3.5 group"
              title="Accueil Aurelex Notaires"
            >
              <span className="relative w-14 h-12 shrink-0">
                <Image
                  src="/images/logo-blanc-notaires-de-france.png"
                  alt="Notaires de France, Aurelex Notaires"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-logo text-[21px] font-semibold tracking-[0.08em] text-paper">
                  Aurelex
                </span>
                <span className="mt-1.5 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.34em] text-paper/75">
                  <span className="w-3.5 h-[1px] bg-brass" aria-hidden="true" />
                  <span>Notaires</span>
                </span>
              </span>
            </a>

            {/* Emblèmes institutionnels existants */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.notaires.fr"
                target="_blank"
                rel="noopener noreferrer"
                title="Notaires de France"
                className="relative w-14 h-16 rounded-[2px] overflow-hidden hover:opacity-90 transition-opacity shrink-0"
              >
                <Image
                  src="/images/etude-darphin-Bureau-notarial-Laval-288849504_5607480895961377_2202912798801463697_n.webp"
                  alt="Notaires de France"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </a>

              <a
                href="https://www.notaires.paris"
                target="_blank"
                rel="noopener noreferrer"
                title="Notaires du Grand Paris"
                className="relative w-14 h-16 rounded-[2px] overflow-hidden hover:opacity-90 transition-opacity shrink-0"
              >
                <Image
                  src="/images/notaire-grand-paris.png"
                  alt="Notaires du Grand Paris"
                  fill
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </a>

              <Link
                href="/rendez-vous"
                title={isEn ? 'Video conference appointments' : 'Rendez-vous en visioconférence'}
                className="relative w-14 h-14 rounded-full overflow-hidden hover:opacity-90 transition-opacity shrink-0"
              >
                <Image
                  src="/images/camera.png"
                  alt={isEn ? 'Video conference' : 'Visioconférence'}
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </Link>
            </div>

            <p className="text-[13.5px] text-paper/80 leading-relaxed max-w-xs">
              {t('tagline')}
            </p>

            <div className="pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-paper/80 mb-3">
                {isEn ? 'Follow us' : 'Suivez-nous'}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="w-11 h-11 inline-flex items-center justify-center rounded-[2px] border border-paper/30 bg-paper/[0.04] text-paper/85 hover:text-paper hover:border-paper/70 hover:bg-paper/10 transition-colors"
                    >
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  );
                })}
                <a
                  href="https://x.com/Notaires_CSN"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  title="X"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-[2px] border border-paper/30 bg-paper/[0.04] text-paper/85 hover:text-paper hover:border-paper/70 hover:bg-paper/10 transition-colors"
                >
                  <svg className="w-[16px] h-[16px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Colonne 2 : Services & Outils */}
          <div className="lg:col-span-3 border-t border-paper/15 pt-8 md:border-t-0 md:pt-0">
            <h2 className={headingClass}>
              {isEn ? 'Services & Tools' : 'Services & Outils'}
            </h2>
            <ul className="mt-5 space-y-1 sm:space-y-2.5">
              {serviceItems.map((item) => (
                <li key={item.href}>
                  {item.external ? (
                    <a href={item.href} className={listLinkClass}>
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <Link href={item.href} className={listLinkClass}>
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Liens utiles */}
          <div className="lg:col-span-3 border-t border-paper/15 pt-8 md:border-t-0 md:pt-0">
            <h2 className={headingClass}>
              {isEn ? 'Useful Links' : 'Liens utiles'}
            </h2>
            <ul className="mt-5 space-y-1 sm:space-y-2.5">
              {OFFICIAL_LINKS.map((link) => {
                const label = isEn ? link.labelEn : link.labelFr;
                const desc = isEn ? link.descEn : link.descFr;
                return (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={desc}
                      className={listLinkClass}
                    >
                      <span>{label}</span>
                      <ExternalLink
                        className="w-3 h-3 text-paper/65 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Colonne 4 : L'Office + Contact */}
          <div className="lg:col-span-3 border-t border-paper/15 pt-8 md:border-t-0 md:pt-0 space-y-8">
            <div>
              <h2 className={headingClass}>
                {isEn ? 'The Firm' : 'L’office'}
              </h2>
              <ul className="mt-5 space-y-1 sm:space-y-2.5">
                {officeItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={listLinkClass}>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={headingClass}>
                {isEn ? 'Contact' : 'Contact'}
              </h2>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-paper/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-paper/75 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed">{tContact('address')}</span>
                </li>

                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-paper/75 shrink-0 mt-2.5 sm:mt-0.5" aria-hidden="true" />
                  <div className="space-y-0.5">
                    <a
                      href="tel:+33142685000"
                      className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-paper underline-offset-4 hover:underline decoration-paper/45 transition-colors tabular-nums"
                    >
                      {tContact('phone')}
                    </a>
                    <p className="text-[12.5px] text-paper/75 leading-snug">
                      {tContact('openingHours')}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-paper/75 shrink-0 mt-2.5 sm:mt-0.5" aria-hidden="true" />
                  <a
                    href="mailto:contact@aurelex-notaires.fr"
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-paper underline-offset-4 hover:underline decoration-paper/45 transition-colors break-all"
                  >
                    {tContact('email')}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Barre basse + bouton retour en haut */}
      <div className="relative z-10 border-t border-paper/15 bg-ink-deep/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-paper/75 text-center md:text-left">
            {t('copyright')}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-paper/75">
              <Link
                href="/mentions-legales"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-paper underline-offset-4 hover:underline transition-colors whitespace-nowrap"
              >
                {t('legalNotice')}
              </Link>
              <span className="text-paper/30" aria-hidden="true">·</span>
              <Link
                href="/confidentialite"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-paper underline-offset-4 hover:underline transition-colors whitespace-nowrap"
              >
                {t('privacyPolicy')}
              </Link>
              <span className="text-paper/30" aria-hidden="true">·</span>
              <Link
                href="/equipe"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-paper underline-offset-4 hover:underline transition-colors whitespace-nowrap"
              >
                {t('sitemap')}
              </Link>
            </div>

            <button
              type="button"
              onClick={handleScrollTop}
              aria-label={isEn ? 'Back to top' : 'Remonter en haut de la page'}
              title={isEn ? 'Back to top' : 'Remonter en haut de la page'}
              className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-[2px] bg-accent hover:bg-accent-hover active:bg-accent-hover text-paper border border-paper/20 transition-colors"
            >
              <ChevronUp className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
