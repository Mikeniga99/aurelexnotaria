'use client';

import React from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations, useLocale } from 'next-intl';
import { Phone, Mail, MapPin, Video, Facebook, Linkedin, Youtube, Instagram } from 'lucide-react';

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

  const labelClass =
    'text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/55';
  const linkClass =
    'text-[13px] text-paper/75 hover:text-paper transition-colors duration-150';

  const navItems = [
    { href: '/etude', label: tNav('about') },
    { href: '/expertises', label: tNav('expertises') },
    { href: '/actualites', label: tNav('news') },
    { href: '/#simulateur', label: tNav('simulator') },
    { href: '/#faq', label: 'FAQ' },
    { href: '/contact', label: tNav('contact') },
    { href: '/rendez-vous', label: tNav('appointment') },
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
    <footer className="bg-ink text-paper">
      {/* Micro-accent : filet de 2px, jamais un aplat */}
      <div className="h-[2px] bg-accent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-8 md:pt-14 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-8 items-start">
          {/* Identité */}
          <div className="lg:col-span-3 space-y-4 md:space-y-5">
            <a
              href={`/${locale}`}
              onClick={handleLogoClick}
              className="inline-flex items-center gap-3.5 group"
              title="Accueil Aurelex Notaires"
            >
              <span className="relative w-16 h-14 shrink-0">
                <Image
                  src="/images/logo-blanc-notaires-de-france.png"
                  alt="Notaires de France — Aurelex Notaires"
                  fill
                  className="object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-logo text-[21px] font-semibold tracking-[0.08em] text-paper">
                  Aurelex
                </span>
                <span className="mt-1.5 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.34em] text-paper/60">
                  <span className="w-3.5 h-[1px] bg-brass" aria-hidden="true" />
                  <span>Notaires</span>
                </span>
              </span>
            </a>

            <p className="text-[13px] text-paper/60 leading-relaxed max-w-xs">
              {t('tagline')}
            </p>

            <div className="flex flex-col items-stretch gap-3 w-full sm:w-fit">
              <Link
                href="/rendez-vous"
                className="inline-flex items-center justify-center gap-2.5 px-3.5 py-2 rounded-[2px] border border-white/15 bg-white/5 text-paper/80 hover:text-paper hover:border-white/30 transition-colors text-[12px]"
              >
                <Video className="w-4 h-4 text-paper/75 shrink-0" />
                <span>
                  {locale === 'en'
                    ? 'Video conference appointments'
                    : 'Rendez-vous en visioconférence'}
                </span>
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 border-t border-white/10 pt-7 md:border-t-0 md:pt-0">
            <div className={labelClass}>{t('quickLinks')}</div>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {navItems.map((item) => (
                <li key={item.href + item.label}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 border-t border-white/10 pt-7 md:border-t-0 md:pt-0">
            <div className={labelClass}>{t('contactAccess')}</div>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="tel:+33142685000"
                  className="inline-flex items-center gap-2.5 text-[13px] text-paper/75 hover:text-paper transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-paper/40 shrink-0" />
                  <span>{tContact('phone')}</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@aurelex-notaires.fr"
                  className="inline-flex items-center gap-2.5 text-[13px] text-paper/75 hover:text-paper transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-paper/40 shrink-0" />
                  <span>{tContact('email')}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[13px] text-paper/75">
                <MapPin className="w-3.5 h-3.5 text-paper/40 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{tContact('address')}</span>
              </li>
            </ul>

            <div className="mt-6 pt-5 border-t border-white/10">
              <div className={`${labelClass} mb-3`}>
                {locale === 'en' ? 'Follow us' : 'Nous suivre'}
              </div>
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
                      className="w-11 h-11 inline-flex items-center justify-center rounded-[2px] border border-white/15 bg-white/[0.03] text-paper/65 hover:text-paper hover:border-white/35 hover:bg-white/[0.08] transition-colors"
                    >
                      <Icon className="w-[29px] h-[29px]" strokeWidth={1.6} />
                    </a>
                  );
                })}
                <a
                  href="https://x.com/Notaires_CSN"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  title="X"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-[2px] border border-white/15 bg-white/[0.03] text-paper/65 hover:text-paper hover:border-white/35 hover:bg-white/[0.08] transition-colors"
                >
                  <svg className="w-[24px] h-[24px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Institutionnel */}
          <div className="lg:col-span-3 border-t border-white/10 pt-7 md:border-t-0 md:pt-0">
            <div className={labelClass}>
              {locale === 'en' ? 'Institutional' : 'Institutionnel'}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 w-full max-w-[300px] items-center">
              <a
                href="https://www.notaires.fr"
                target="_blank"
                rel="noopener noreferrer"
                title="Notaires de France"
                className="relative h-20 sm:h-24 rounded-md overflow-hidden hover:opacity-90 transition-opacity"
              >
                <Image
                  src="/images/etude-darphin-Bureau-notarial-Laval-288849504_5607480895961377_2202912798801463697_n.webp"
                  alt="Notaires de France"
                  fill
                  className="object-contain"
                />
              </a>

              <a
                href="https://www.notaires.paris"
                target="_blank"
                rel="noopener noreferrer"
                title="Notaires du Grand Paris"
                className="relative h-20 sm:h-24 rounded-md overflow-hidden hover:opacity-90 transition-opacity"
              >
                <Image
                  src="/images/notaire-grand-paris.png"
                  alt="Notaires du Grand Paris"
                  fill
                  className="object-contain p-1"
                />
              </a>

              <Link
                href="/rendez-vous"
                title={locale === 'en' ? 'Video conference appointments' : 'Rendez-vous en visioconférence'}
                className="relative h-16 sm:h-20 rounded-full overflow-hidden hover:opacity-90 transition-opacity"
              >
                <Image
                  src="/images/camera.png"
                  alt={locale === 'en' ? 'Video conference' : 'Visioconférence'}
                  fill
                  className="object-contain"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Barre basse */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-paper/55 text-center md:text-left">
            {t('copyright')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-6 text-[11px] text-paper/55">
            <Link href="/mentions-legales" className="hover:text-paper transition-colors whitespace-nowrap">
              {t('legalNotice')}
            </Link>
            <span className="text-paper/20">·</span>
            <Link href="/confidentialite" className="hover:text-paper transition-colors whitespace-nowrap">
              {t('privacyPolicy')}
            </Link>
            <span className="text-paper/20">·</span>
            <Link href="/equipe" className="hover:text-paper transition-colors whitespace-nowrap">
              {t('sitemap')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
