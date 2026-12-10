import React from 'react';
import type { Metadata } from 'next';
import { Lock } from 'lucide-react';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn ? 'Privacy Policy' : 'Politique de confidentialité',
    description: isEn
      ? 'Personal data protection, GDPR compliance, and professional secrecy at Aurelex Notaires.'
      : 'Protection des données personnelles, conformité RGPD et secret professionnel chez Aurelex Notaires.',
    alternates: { canonical: `/${locale}/confidentialite`, languages: { fr: '/fr/confidentialite', en: '/en/confidentialite' } },
  };
}

export default async function ConfidentialitePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';

  return (
    <div className="bg-[#F8FAFC] text-slate-900 pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        <Breadcrumbs locale={locale} items={[{ label: isEn ? 'Privacy Policy' : 'Confidentialité' }]} />
        <div className="space-y-3 border-b border-slate-200 pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B08D55]">
            <Lock className="w-4 h-4" />
            <span>{isEn ? 'GDPR & Professional Secrecy' : 'RGPD & Secret professionnel'}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            {isEn ? 'Privacy Policy' : 'Politique de confidentialité'}
          </h1>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-slate-950">
              {isEn ? '1. Data Controller & Purpose' : '1. Responsable de traitement et finalités'}
            </h2>
            <p>
              {isEn
                ? 'Aurelex Notaires processes personal data collected via appointment forms, contact inquiries, and the client document portal solely for preparing notarial deeds, verifying identity, and fulfilling statutory obligations.'
                : 'Aurelex Notaires traite les données recueillies via les formulaires de rendez-vous, de contact et l’espace client (GED) exclusivement pour l’instruction des dossiers notariaux, la vérification d’identité et le respect des obligations légales.'}
            </p>
          </section>

          <section className="space-y-2 pt-4 border-t border-slate-100">
            <h2 className="font-serif text-xl font-bold text-slate-950">
              {isEn ? '2. Retention & Security' : '2. Conservation et sécurité'}
            </h2>
            <p>
              {isEn
                ? 'Authentic deeds and supporting records are archived in accordance with statutory notarial retention rules. Access to the client portal and back-office is protected by encrypted sessions and role-based access control.'
                : 'Les minutes et pièces justificatives sont conservées selon les durées légales applicables à la profession notariale. Les accès à l’espace client et au back-office sont sécurisés par sessions chiffrées et contrôle d’accès par rôle.'}
            </p>
          </section>

          <section className="space-y-2 pt-4 border-t border-slate-100">
            <h2 className="font-serif text-xl font-bold text-slate-950">
              {isEn ? '3. Your Rights' : '3. Vos droits'}
            </h2>
            <p>
              {isEn
                ? 'Under the GDPR, you may exercise your rights of access, rectification, or erasure (subject to statutory archiving obligations) by writing to contact@aurelex-notaires.fr.'
                : 'Conformément au RGPD, vous disposez d’un droit d’accès, de rectification et d’effacement (sous réserve des obligations légales de conservation notariale) en écrivant à contact@aurelex-notaires.fr.'}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
