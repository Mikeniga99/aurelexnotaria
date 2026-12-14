import React from 'react';
import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { MapPin, Phone, Printer, Mail, Calendar, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn ? 'Contact — Aurelex Notaires Paris' : 'CONTACT - AURELEX NOTAIRES',
    description: isEn
      ? 'Contact Aurelex Notaires at 18 Place Vendôme, Paris.'
      : 'Contactez l’office notarial Aurelex Notaires à Paris Ier.',
    alternates: { canonical: `/${locale}/contact`, languages: { fr: '/fr/contact', en: '/en/contact' } },
  };
}

export default function ContactPage() {
  const t = useTranslations('contact');

  return (
    <div className="bg-white text-slate-950 min-h-screen pt-32 pb-20 lg:pt-36 lg:pb-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">

        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Contact' }]} />

        {/* Titre principal */}
        <div className="text-center space-y-4">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1938] uppercase tracking-wide">
            CONTACT - AURELEX NOTAIRES
          </h1>

          <div className="pt-4 space-y-3">
            <p className="text-base sm:text-lg font-medium text-slate-700">
              Prendre un rendez-vous en ligne :
            </p>
            <div>
              <Link
                href="/rendez-vous"
                className="inline-flex items-center gap-2 bg-[#0B1938] hover:bg-[#060D1F] text-white font-bold px-8 py-3 rounded-md text-sm uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" />
                <span>Rendez-vous</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Grille deux colonnes : Accessibilité & Adresse */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-slate-200">

          {/* Colonne gauche : Accès */}
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[#0B1938]">
              Notre étude est accessible :
            </h2>

            <div className="space-y-4 text-sm text-slate-700">
              <div>
                <strong className="block font-bold text-slate-950 mb-2">Par le métro :</strong>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full bg-amber-600 text-white font-bold text-xs flex items-center justify-center">3</span>
                  <span className="w-6 h-6 rounded-full bg-orange-600 text-white font-bold text-xs flex items-center justify-center">7</span>
                  <span className="w-6 h-6 rounded-full bg-purple-700 text-white font-bold text-xs flex items-center justify-center">8</span>
                  <span className="w-6 h-6 rounded-full bg-purple-900 text-white font-bold text-xs flex items-center justify-center">14</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Lignes 3, 7, 8, 14 (Station Opéra / Pyramides / Concorde, face à la Place Vendôme).
                </p>
              </div>

              <div className="pt-2">
                <strong className="block font-bold text-slate-950 mb-1">Par le Vélib :</strong>
                <ul className="list-disc list-inside text-xs sm:text-sm text-slate-600 space-y-1">
                  <li>Station n° 1002 — Place Vendôme</li>
                  <li>Station n° 1003 — Rue de la Paix</li>
                  <li>Station n° 1010 — Avenue de l'Opéra</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Colonne droite : Adresse & Coordonnées */}
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[#0B1938]">
              Adresse
            </h2>

            <ul className="space-y-3.5 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0B1938] shrink-0 mt-1" />
                <span>18 Place Vendôme, 75001 Paris</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#0B1938] shrink-0" />
                <span>Téléphone : 01 42 68 50 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Printer className="w-4 h-4 text-[#0B1938] shrink-0" />
                <span>Télécopie : 01 42 68 50 09</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#0B1938] shrink-0" />
                <span>Email : contact@aurelex-notaires.fr</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Section CityMapper */}
        <div className="pt-10 border-t border-slate-200 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#0B1938]">
            CityMapper
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Dirigez-vous vers l'Étude Aurelex Notaires grâce à CityMapper pour planifier votre itinéraire en transports en commun, à vélo ou à pied.
          </p>
          <div>
            <a
              href="https://citymapper.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1938] hover:text-[#8A6D3B] underline transition-colors"
            >
              <span>Ouvrir l'itinéraire CityMapper</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
