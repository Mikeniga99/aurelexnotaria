'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/routing';
import {
  Menu,
  X,
  ArrowRight,
  User,
  LogOut,
  LayoutDashboard,
} from 'lucide-react';

interface SessionUser {
  firstName: string;
  lastName: string;
  role: string;
}

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);

  useEffect(() => {
    fetch('/api/v1/auth/me', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.data) {
          setSessionUser({
            firstName: data.data.firstName || '',
            lastName: data.data.lastName || '',
            role: data.data.role || 'VISITOR',
          });
        }
      })
      .catch(() => {})
      .finally(() => setSessionChecked(true));
  }, []);

  const handleLogout = async () => {
    await fetch('/api/v1/auth/logout', { method: 'POST', credentials: 'include' });
    setSessionUser(null);
    window.location.reload();
  };

  const isAdmin =
    sessionUser && ['ADMIN', 'SUPER_ADMIN', 'COLLABORATOR', 'EDITOR'].includes(sessionUser.role);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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

  const handleNavClick = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (href.startsWith('/#')) {
      const anchor = href.replace('/', '');
      const currentPath = window.location.pathname;
      const homePath = `/${locale}`;
      if (currentPath === homePath || currentPath === '/' || currentPath === `${homePath}/`) {
        const el = document.querySelector(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.location.href = `/${locale}${href.replace('/', '')}`;
      return;
    }

    const targetUrl = href === '/' ? `/${locale}` : `/${locale}${href}`;
    if (window.location.pathname === targetUrl) {
      window.location.reload();
    } else {
      window.location.href = targetUrl;
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/etude', label: t('about') },
    { href: '/expertises', label: t('expertises') },
    { href: '/actualites', label: t('news') },
    { href: '/#simulateur', label: t('simulator') },
    { href: '/contact', label: t('contact') },
  ];

  const nextLocale = locale === 'fr' ? 'en' : 'fr';
  const handleLocaleSwitch = () => {
    setMobileMenuOpen(false);
    router.replace(pathname || '/', { locale: nextLocale });
  };

  const linkBase = 'text-[13px] transition-colors duration-150';
  const actionBase =
    'inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[12px] font-medium transition-all duration-150';

  return (
    <header className="fixed top-0 inset-x-0 z-50 text-ink">
      <div
        className={`bg-white/[0.96] backdrop-blur-xl backdrop-saturate-150 transition-shadow duration-200 border-b border-ink/10 ${
          scrolled
            ? 'shadow-[inset_0_1px_0_rgba(255,255,255,1),0_12px_32px_-8px_rgba(14,34,68,0.16)]'
            : 'shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_24px_-6px_rgba(14,34,68,0.10)]'
        }`}
      >
        <div
          className={`max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6 transition-[padding] duration-200 ${
            scrolled ? 'py-2.5' : 'py-3.5'
          }`}
        >
          {/* Identité */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`/${locale}`}
              onClick={handleLogoClick}
              className="flex items-center gap-3 shrink-0 group"
              title="Accueil Aurelex Notaires"
            >
              <span className="relative w-9 h-9 rounded-lg overflow-hidden shrink-0">
                <Image
                  src="/images/favicon.png"
                  alt="Aurelex Notaires"
                  fill
                  className="object-contain p-0.5"
                  priority
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-[20px] tracking-[0.005em] text-ink">
                  Aurelex
                </span>
                <span className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.28em] text-ink/60">
                  Notaires
                </span>
              </span>
            </a>

            <span className="hidden sm:block h-6 w-px bg-ink/15" aria-hidden="true" />

            <span
              title="République Française — Officier public et ministériel"
              className="hidden sm:inline-flex items-center justify-center h-8 w-[114px] rounded-md overflow-hidden border border-ink/10 shrink-0"
            >
              <Image
                src="/images/drapeau-marianne.png"
                alt="République Française — Marianne"
                width={114}
                height={32}
                className="object-cover w-full h-full"
                priority
              />
            </span>
          </div>

          {/* Navigation desktop */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9 ml-8">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href) && !link.href.includes('#');
              return (
                <a
                  key={link.label}
                  href={link.href === '/' ? `/${locale}` : `/${locale}${link.href}`}
                  onClick={handleNavClick(link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 ${linkBase} ${
                    isActive
                      ? 'text-ink font-semibold'
                      : 'font-medium text-ink/70 hover:text-ink'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-info" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions desktop */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {sessionChecked && sessionUser ? (
              <>
                {isAdmin && (
                  <a
                    href="/admin"
                    className={`${actionBase} text-ink/75 hover:text-ink`}
                    title={t('admin')}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span className="hidden xl:inline">{t('admin')}</span>
                  </a>
                )}
                <a
                  href="/espace-client"
                  className={`${actionBase} border border-ink/15 bg-white/60 text-ink hover:border-ink/30 hover:bg-white`}
                  title={t('mySpace')}
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="max-w-[100px] truncate">
                    {sessionUser.firstName || t('mySpace')}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`${actionBase} text-ink/55 hover:text-ink`}
                  title={t('logout')}
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </>
            ) : sessionChecked && !sessionUser ? (
              <a
                href="/admin/login?mode=login"
                className={`${actionBase} bg-info text-white hover:bg-ink shadow-sm`}
                title={t('login')}
              >
                <User className="w-3.5 h-3.5" />
                <span>{t('login')}</span>
              </a>
            ) : (
              <span className="h-9 w-24 rounded-lg border border-ink/10" aria-hidden="true" />
            )}

            <button
              type="button"
              onClick={handleLocaleSwitch}
              className="h-9 px-3 rounded-lg border border-ink/15 bg-white/60 text-[11px] font-semibold tracking-[0.12em] uppercase text-ink/75 hover:text-ink hover:border-ink/30 hover:bg-white transition-all"
              title={locale === 'fr' ? 'Switch to English' : 'Passer en français'}
            >
              {nextLocale}
            </button>
          </div>

          {/* Menu mobile */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={handleLocaleSwitch}
              className="h-9 px-3 rounded-lg border border-ink/15 bg-white/60 text-[11px] font-semibold tracking-[0.12em] uppercase text-ink/80"
              title={locale === 'fr' ? 'Switch to English' : 'Passer en français'}
            >
              {nextLocale}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex items-center justify-center w-9 h-9 rounded-lg border border-ink/15 bg-white/60 text-ink hover:border-ink/30 transition-colors"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Tiroir mobile */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full inset-x-0 max-h-[calc(100vh-64px)] overflow-y-auto bg-white/[0.98] backdrop-blur-xl backdrop-saturate-150 border-b border-ink/10 shadow-[0_24px_48px_-16px_rgba(14,34,68,0.18)]">
          <nav className="px-5 sm:px-8 py-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href === '/' ? `/${locale}` : `/${locale}${link.href}`}
                onClick={handleNavClick(link.href)}
                className="flex items-center justify-between py-3.5 border-b border-ink/10 text-[15px] text-ink/85 hover:text-ink transition-colors"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-4 h-4 text-ink/35" />
              </a>
            ))}
          </nav>

          <div className="px-5 sm:px-8 pt-4 pb-6">
            {sessionChecked && sessionUser ? (
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="/espace-client"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 h-10 rounded-lg border border-ink/15 bg-white text-ink text-[12px]"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="truncate">{sessionUser.firstName || t('mySpace')}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center justify-center gap-2 h-10 rounded-lg border border-ink/15 bg-white text-ink/70 text-[12px]"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t('logout')}</span>
                </button>
              </div>
            ) : (
              <a
                href="/admin/login?mode=login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 h-11 rounded-lg bg-info text-white text-[13px] font-medium hover:bg-ink transition-colors shadow-sm"
              >
                <User className="w-4 h-4" />
                <span>{t('login')}</span>
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
