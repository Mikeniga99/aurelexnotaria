'use client';

import React from 'react';
import { usePathname } from '@/i18n/routing';
import { useLocale } from 'next-intl';
import { Home, Briefcase, Users, Calendar, Phone } from 'lucide-react';

export function BottomNav() {
  const pathname = usePathname();
  const locale = useLocale();

  const handleNavClick = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetUrl = href === '/' ? `/${locale}` : `/${locale}${href}`;
    if (window.location.pathname === targetUrl) {
      window.location.reload();
    } else {
      window.location.href = targetUrl;
    }
  };

  const navItems = [
    { href: '/', label: 'Accueil', icon: Home },
    { href: '/expertises', label: 'Domaines', icon: Briefcase },
    { href: '/rendez-vous', label: 'RDV', icon: Calendar, highlight: true },
    { href: '/equipe', label: 'Office', icon: Users },
    { href: '/contact', label: 'Contact', icon: Phone },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-paper border-t border-line pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-5 h-[60px]">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <a
              key={item.href}
              href={item.href === '/' ? `/${locale}` : `/${locale}${item.href}`}
              onClick={handleNavClick(item.href)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
                isActive
                  ? 'text-accent'
                  : item.highlight
                    ? 'text-accent'
                    : 'text-ink-muted hover:text-ink'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-[2px] bg-accent" />
              )}
              <Icon
                className={`w-[19px] h-[19px] ${item.highlight ? 'stroke-[2.1]' : 'stroke-[1.7]'}`}
              />
              <span
                className={`text-[10px] leading-none ${
                  isActive || item.highlight ? 'font-semibold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
