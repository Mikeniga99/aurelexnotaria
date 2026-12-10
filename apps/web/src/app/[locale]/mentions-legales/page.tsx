import React from 'react';
import type { Metadata } from 'next';
import { ShieldCheck, Scale, Building2 } from 'lucide-react';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn ? 'Legal Notice' : 'Mentions légales',
    description: isEn
      ? 'Legal information, regulatory authority, and professional rules governing Aurelex Notaires.'
      : 'Mentions légales, informations réglementaires et autorité de tutelle de l’office notarial Aurelex Notaires.',
    alternates: { canonical: `/${locale}/mentions-legales`, languages: { fr: '/fr/mentions-legales', en: '/en/mentions-legales' } },
  };
}

export default async function MentionsLegalesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';

  return (
    <div className="bg-[#F8FAFC] text-slate-900 pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        <Breadcrumbs locale={locale} items={[{ label: isEn ? 'Legal Notice' : 'Mentions légales' }]} />
        <div className="space-y-3 border-b border-slate-200 pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B08D55]">
            <Scale className="w-4 h-4" />
            <span>{isEn ? 'Regulatory Disclosures' : 'Informations réglementaires'}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            {isEn ? 'Legal Notice' : 'Mentions légales'}
          </h1>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-slate-950 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#B08D55]" />
              <span>{isEn ? '1. Publisher & Office Identification' : '1. Éditeur du site'}</span>
            </h2>
            <p>
              <strong>Aurelex Notaires</strong> — Office Notarial sis au <strong>18, Place Vendôme, 75001 Paris</strong>.
            </p>
            <p>
              Téléphone : <strong>+33 (0)1 42 68 50 00</strong> · E-mail : <strong>contact@aurelex-notaires.fr</strong>
            </p>
          </section>

          <section className="space-y-2 pt-4 border-t border-slate-100">
            <h2 className="font-serif text-xl font-bold text-slate-950 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B08D55]" />
              <span>{isEn ? '2. Professional Title & Supervisory Body' : '2. Titre professionnel et autorité de tutelle'}</span>
            </h2>
            <p>
              {isEn
                ? 'The notaries practicing at Aurelex Notaires hold the French title of Notaire, appointed by order of the French Minister of Justice, and are subject to the Chambre des Notaires de Paris and the Conseil Supérieur du Notariat.'
                : 'Les notaires exerçant au sein de l’étude Aurelex Notaires sont titulaires du titre de notaire attribué en France par arrêté du Garde des Sceaux, Ministre de la Justice. L’office relève de la Chambre des Notaires de Paris et du Conseil Supérieur du Notariat (60 Boulevard de la Tour-Maubourg, 75007 Paris).'}
            </p>
          </section>

          <section className="space-y-2 pt-4 border-t border-slate-100">
            <h2 className="font-serif text-xl font-bold text-slate-950">
              {isEn ? '3. Notarial Ombudsman' : '3. Médiateur du notariat'}
            </h2>
            <p>
              {isEn
                ? 'In the event of an unresolved dispute, clients may refer the matter free of charge to the Médiateur du notariat (60 Boulevard de la Tour-Maubourg, 75007 Paris — mediateur-notariat.notaires.fr).'
                : 'En cas de litige non résolu avec l’office, vous pouvez saisir gratuitement le Médiateur du notariat : 60 Boulevard de la Tour-Maubourg, 75007 Paris (mediateur-notariat.notaires.fr).'}
            </p>
          </section>

          <section className="space-y-2 pt-4 border-t border-slate-100">
            <h2 className="font-serif text-xl font-bold text-slate-950">
              {isEn ? '4. Regulated Tariffs' : '4. Tarifs réglementés'}
            </h2>
            <p>
              {isEn
                ? 'Notarial emoluments are strictly governed by the French Commercial Code (articles L.444-1 et seq. and A.444-53 et seq.).'
                : 'Les émoluments perçus par l’office sont strictement encadrés par le Code de commerce (articles L.444-1 et suivants, et A.444-53 et suivants).'}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
