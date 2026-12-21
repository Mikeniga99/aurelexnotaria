'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import {
  Menu,
  X,
  ArrowRight,
  User,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from 'lucide-react';

interface SessionUser {
  firstName: string;
  lastName: string;
  role: string;
}

interface DropdownItem {
  href: string;
  labelFr: string;
  labelEn: string;
}

const expertiseItems: DropdownItem[] = [
  { href: '/expertises/strategie-patrimoniale', labelFr: 'Stratégie patrimoniale', labelEn: 'Asset Strategy' },
  { href: '/expertises/patrimoine', labelFr: 'Patrimoine', labelEn: 'Wealth & Estate' },
  { href: '/expertises/entreprise', labelFr: 'Entreprise', labelEn: 'Corporate & Business' },
  { href: '/expertises/immobilier', labelFr: 'Immobilier', labelEn: 'Real Estate' },
  { href: '/expertises/famille', labelFr: 'Famille', labelEn: 'Family & Succession' },
  { href: '/expertises/financement', labelFr: 'Financement', labelEn: 'Financing & Loans' },
];

const outilsTarifsItems: DropdownItem[] = [
  { href: '/rendez-vous', labelFr: 'Prise de RDV', labelEn: 'Appointment Booking' },
  { href: '/outils/telechargements', labelFr: 'Téléchargements utiles', labelEn: 'Useful Downloads' },
  { href: '/outils/dossiers-thematiques', labelFr: 'Dossiers thématiques', labelEn: 'Thematic Guides' },
  { href: '/outils/calculs', labelFr: 'Outils de calculs', labelEn: 'Calculation Tools' },
  { href: '/outils/liens-utiles', labelFr: 'Liens utiles', labelEn: 'Useful Links' },
  { href: '/outils/satisfaction-client', labelFr: 'Satisfaction client', labelEn: 'Client Reviews' },
  { href: '/outils/politique-tarifaire', labelFr: 'Politique tarifaire', labelEn: 'Fee Schedule' },
];

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!openDropdown) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const key = openDropdown;
        setOpenDropdown(null);
        triggerRefs.current[key]?.focus();
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown]);

  const handleMouseEnter = (key: string) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setOpenDropdown(key);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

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
    setOpenDropdown(null);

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
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hasDarkHero =
    pathname === '/' ||
    pathname === '/etude' ||
    pathname === '/equipe' ||
    pathname === '/actualites' ||
    pathname === '/rendez-vous' ||
    pathname.startsWith('/expertises/') ||
    pathname.startsWith('/outils/');

  const isTransparent = hasDarkHero && !scrolled && !mobileMenuOpen;

  const navLinks = [
    { key: 'home', href: '/', labelFr: 'Accueil', labelEn: 'Home' },
    {
      key: 'expertises',
      href: '/expertises',
      labelFr: 'Expertises',
      labelEn: 'Expertise',
      dropdownItems: expertiseItems,
    },
    { key: 'actualites', href: '/actualites', labelFr: 'Actualités', labelEn: 'News' },
    { key: 'equipe', href: '/equipe', labelFr: 'Équipe', labelEn: 'Team' },
    {
      key: 'outils-et-tarifs',
      href: '/outils',
      labelFr: 'Outils et tarifs',
      labelEn: 'Tools & Fees',
      dropdownItems: outilsTarifsItems,
    },
    { key: 'simulateur', href: '/outils/calculs', labelFr: 'Simulateur', labelEn: 'Simulator' },
    { key: 'contact', href: '/contact', labelFr: 'Contact', labelEn: 'Contact' },
  ];

  const nextLocale = locale === 'fr' ? 'en' : 'fr';
  const handleLocaleSwitch = () => {
    setMobileMenuOpen(false);
    if (typeof document !== 'undefined') {
      document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    }
    router.replace(pathname || '/', { locale: nextLocale });
  };

  const actionBase =
    'inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[12px] font-medium transition-all duration-150';

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${isTransparent ? 'text-white' : 'text-ink'}`}>
      <div
        className={`transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent'
            : scrolled
              ? 'bg-white/95 backdrop-blur-xl backdrop-saturate-150 border-b border-ink/10 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_12px_32px_-8px_rgba(14,34,68,0.16)]'
              : 'bg-white/85 backdrop-blur-xl backdrop-saturate-150 border-b border-ink/10 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_24px_-6px_rgba(14,34,68,0.10)]'
        }`}
      >
        <div
          className={`max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 flex items-center justify-between gap-4 transition-[padding] duration-300 ${
            scrolled ? 'py-2.5' : 'py-3.5'
          }`}
        >
          {/* Identité */}
          <div className="flex items-center gap-3.5 shrink-0">
            <a
              href={`/${locale}`}
              onClick={handleLogoClick}
              className="flex items-center gap-3 shrink-0 group"
              title="Accueil Aurelex Notaires"
            >
              <span
                className={`relative w-12 h-12 sm:w-14 sm:h-12 rounded-lg overflow-hidden shrink-0 transition-colors duration-300 ${
                  isTransparent ? 'bg-transparent' : 'bg-ink'
                }`}
              >
                <Image
                  src="/images/logo-blanc-notaires-de-france.png"
                  alt="Notaires de France — Aurelex Notaires"
                  fill
                  className="object-contain scale-[1.25]"
                  priority
                />
              </span>
              <span className="flex flex-col leading-none">
                <span
                  className={`font-logo text-[22px] sm:text-[24px] font-semibold tracking-[0.08em] transition-colors duration-300 ${
                    isTransparent ? 'text-white' : 'text-ink'
                  }`}
                >
                  Aurelex
                </span>
                <span
                  className={`mt-1 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.34em] transition-colors duration-300 ${
                    isTransparent ? 'text-white/75' : 'text-ink/65'
                  }`}
                >
                  <span className="w-3.5 h-[1px] bg-brass" aria-hidden="true" />
                  <span>Notaires</span>
                </span>
              </span>
            </a>
          </div>

          {/* Navigation desktop */}
          <nav ref={navRef} className="hidden lg:flex items-center gap-1.5 xl:gap-2.5 ml-4">
            {(() => {
              const activeHref = navLinks
                .filter(
                  (l) =>
                    l.key !== 'home' &&
                    l.href !== '/' &&
                    !l.href.includes('#') &&
                    (pathname === l.href || pathname.startsWith(`${l.href}/`))
                )
                .sort((a, b) => b.href.length - a.href.length)[0]?.href;

              return navLinks.map((link) => {
                const label = locale === 'fr' ? link.labelFr : link.labelEn;
                const hasDropdown = Boolean(link.dropdownItems && link.dropdownItems.length > 0);
                const isOpen = openDropdown === link.key;
                const isActive = link.key !== 'home' && link.href === activeHref;

              if (hasDropdown) {
                const submenuId = `desktop-submenu-${link.key}`;
                return (
                  <div
                    key={link.key}
                    className="relative group py-1"
                    onMouseEnter={() => handleMouseEnter(link.key)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      ref={(el) => {
                        triggerRefs.current[link.key] = el;
                      }}
                      type="button"
                      onClick={(e) => {
                        if (e.detail === 0) {
                          setOpenDropdown(isOpen ? null : link.key);
                        } else {
                          setOpenDropdown(link.key);
                        }
                      }}
                      aria-expanded={isOpen}
                      aria-controls={submenuId}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-bold text-[12px] xl:text-[13px] tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                        isTransparent
                          ? isOpen || isActive
                            ? 'bg-white/15 text-white'
                            : 'text-white/90 hover:text-white hover:bg-white/15'
                          : isOpen || isActive
                            ? 'bg-[#031b38] text-white shadow-sm'
                            : 'text-ink/85 hover:text-white hover:bg-[#031b38]'
                      }`}
                    >
                      <span>{label.toUpperCase()}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-white' : 'text-current'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Menu déroulant au hover */}
                    <div
                      id={submenuId}
                      className={`absolute left-0 top-full pt-1.5 w-64 z-50 transition-all duration-200 origin-top-left ${
                        isOpen
                          ? 'opacity-100 scale-100 pointer-events-auto visible'
                          : 'opacity-0 scale-95 pointer-events-none invisible group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto group-hover:visible'
                      }`}
                    >
                      <div className="bg-white rounded-lg shadow-2xl border border-slate-200/90 py-1 overflow-hidden">
                        {link.dropdownItems!.map((item, index) => {
                          const itemLabel = locale === 'fr' ? item.labelFr : item.labelEn;
                          const isLast = index === link.dropdownItems!.length - 1;
                          return (
                            <a
                              key={item.labelFr}
                              href={`/${locale}${item.href}`}
                              onClick={handleNavClick(item.href)}
                              className={`block px-5 py-2.5 text-[13.5px] font-normal text-slate-600 hover:text-[#031b38] hover:bg-slate-50 transition-colors ${
                                !isLast ? 'border-b border-dashed border-slate-200/70' : ''
                              }`}
                            >
                              {itemLabel}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={link.key}
                  href={link.href === '/' ? `/${locale}` : `/${locale}${link.href}`}
                  onClick={handleNavClick(link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center px-3.5 py-2 rounded-lg font-bold text-[12px] xl:text-[13px] tracking-wider uppercase transition-all duration-200 ${
                    isTransparent
                      ? isActive
                        ? 'bg-white/15 text-white'
                        : 'text-white/90 hover:text-white hover:bg-white/15'
                      : isActive
                        ? 'bg-[#031b38] text-white shadow-sm'
                        : 'text-ink/85 hover:text-white hover:bg-[#031b38]'
                  }`}
                >
                  {label.toUpperCase()}
                </a>
              );
            });
            })()}
          </nav>

          {/* Actions desktop */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {sessionChecked && sessionUser ? (
              <>
                {isAdmin && (
                  <a
                    href="/admin"
                    className={`${actionBase} ${
                      isTransparent ? 'text-white/85 hover:text-white' : 'text-ink/75 hover:text-ink'
                    }`}
                    title={t('admin')}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span className="hidden xl:inline">{t('admin')}</span>
                  </a>
                )}
                <a
                  href={`/espace-client?lang=${locale}`}
                  className={`${actionBase} ${
                    isTransparent
                      ? 'border border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
                      : 'border border-ink/15 bg-white/60 text-ink hover:border-ink/30 hover:bg-white'
                  }`}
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
                  className={`${actionBase} ${
                    isTransparent ? 'text-white/75 hover:text-white' : 'text-ink/55 hover:text-ink'
                  }`}
                  title={t('logout')}
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </>
            ) : sessionChecked && !sessionUser ? (
              <a
                href={`/admin/login?mode=login&lang=${locale}`}
                className={`${actionBase} ${
                  isTransparent
                    ? 'bg-white/15 border border-white/30 text-white hover:bg-white/25 backdrop-blur-sm'
                    : 'bg-info text-white hover:bg-ink shadow-sm'
                }`}
                title={t('login')}
              >
                <User className="w-3.5 h-3.5" />
                <span>{t('login')}</span>
              </a>
            ) : (
              <span className="h-9 w-24 opacity-0 pointer-events-none" aria-hidden="true" />
            )}

            <button
              type="button"
              onClick={handleLocaleSwitch}
              className={`h-9 px-3 rounded-lg border text-[11px] font-semibold tracking-[0.12em] uppercase transition-all ${
                isTransparent
                  ? 'border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
                  : 'border-ink/15 bg-white/60 text-ink/75 hover:text-ink hover:border-ink/30 hover:bg-white'
              }`}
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
              className={`h-9 px-3 rounded-lg border text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                isTransparent
                  ? 'border-white/30 bg-white/10 text-white backdrop-blur-sm'
                  : 'border-ink/15 bg-white/60 text-ink/80'
              }`}
              title={locale === 'fr' ? 'Switch to English' : 'Passer en français'}
            >
              {nextLocale}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`flex items-center justify-center w-9 h-9 rounded-lg border transition-colors ${
                isTransparent
                  ? 'border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
                  : 'border-ink/15 bg-white/60 text-ink hover:border-ink/30'
              }`}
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
            {navLinks.map((link) => {
              const label = locale === 'fr' ? link.labelFr : link.labelEn;
              const hasDropdown = Boolean(link.dropdownItems && link.dropdownItems.length > 0);
              const isAccordionOpen = mobileAccordion === link.key;

              if (hasDropdown) {
                const mobileSubmenuId = `mobile-submenu-${link.key}`;
                return (
                  <div key={link.key} className="border-b border-ink/10">
                    <button
                      type="button"
                      onClick={() => setMobileAccordion(isAccordionOpen ? null : link.key)}
                      aria-expanded={isAccordionOpen}
                      aria-controls={mobileSubmenuId}
                      className="w-full flex items-center justify-between py-3.5 min-h-[44px] text-[15px] text-ink/85 font-semibold hover:text-ink transition-colors text-left cursor-pointer"
                    >
                      <span>{label}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isAccordionOpen ? 'rotate-180 text-ink' : 'text-ink/50'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isAccordionOpen && (
                      <div
                        id={mobileSubmenuId}
                        className="pl-4 pb-3 space-y-1 border-t border-ink/5 pt-2 bg-slate-50/70 rounded-lg mb-2"
                      >
                        {link.dropdownItems!.map((item) => (
                          <a
                            key={item.labelFr}
                            href={`/${locale}${item.href}`}
                            onClick={handleNavClick(item.href)}
                            className="block py-2 px-3 text-[13.5px] text-slate-700 hover:text-[#031b38] hover:bg-slate-100 rounded-md transition-colors"
                          >
                            {locale === 'fr' ? item.labelFr : item.labelEn}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.key}
                  href={link.href === '/' ? `/${locale}` : `/${locale}${link.href}`}
                  onClick={handleNavClick(link.href)}
                  className="flex items-center justify-between py-3.5 border-b border-ink/10 text-[15px] text-ink/85 hover:text-ink transition-colors"
                >
                  <span>{label}</span>
                  <ArrowRight className="w-4 h-4 text-ink/35" />
                </a>
              );
            })}
          </nav>

          <div className="px-5 sm:px-8 pt-4 pb-6">
            {sessionChecked && sessionUser ? (
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`/espace-client?lang=${locale}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 h-10 rounded-lg border border-ink/15 bg-[#031b38] text-white text-[12px]"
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
                href={`/admin/login?mode=login&lang=${locale}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 h-11 rounded-lg bg-[#031b38] text-white text-[13px] font-medium hover:bg-ink transition-colors shadow-sm"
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
