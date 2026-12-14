import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { ArrowRight, ExternalLink, CheckCircle2, FileText, Calendar, Scale } from 'lucide-react';
import { CurvedSplitHero } from '@/components/public/CurvedSplitHero';
import { Breadcrumbs } from '@/components/public/Breadcrumbs';
import { NotaryFeeSimulator } from '@/components/public/NotaryFeeSimulator';
import {
  OUTILS_PAGES,
  getOutilBySlug,
  CHECKLIST_DOWNLOADS,
  THEMATIC_DOSSIERS,
  OFFICIAL_LINKS,
} from '@/data/outils';

export function generateStaticParams() {
  const locales = ['fr', 'en'];
  return locales.flatMap((locale) =>
    OUTILS_PAGES.map((p) => ({
      locale,
      slug: p.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = getOutilBySlug(slug);
  if (!page) return {};
  const isEn = locale === 'en';
  return {
    title: `${isEn ? page.titleEn : page.titleFr} | Aurelex Notaires`,
    description: isEn ? page.subtitleEn : page.subtitleFr,
    alternates: {
      canonical: `/${locale}/outils/${page.slug}`,
      languages: {
        fr: `/fr/outils/${page.slug}`,
        en: `/en/outils/${page.slug}`,
      },
    },
  };
}

export default async function OutilDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const page = getOutilBySlug(slug);
  if (!page) notFound();

  const isEn = locale === 'en';
  const otherPages = OUTILS_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <div className="bg-paper text-ink min-h-screen">
      <CurvedSplitHero
        title={isEn ? page.titleEn : page.titleFr}
        subtitle={isEn ? page.subtitleEn : page.subtitleFr}
        imageSrc={page.img}
        imageAlt={isEn ? page.titleEn : page.titleFr}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <Breadcrumbs
            items={[
              { label: isEn ? 'Tools & Fees' : 'Outils et Tarifs', href: '/outils' },
              { label: isEn ? page.shortTitleEn : page.shortTitleFr },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contenu principal selon la rubrique */}
            <div className="lg:col-span-8 space-y-8">
              {page.slug === 'telechargements' && (
                <div className="space-y-6">
                  {CHECKLIST_DOWNLOADS.map((group) => (
                    <div
                      key={group.id}
                      className="bg-white border border-line rounded-[2px] p-6 sm:p-8 space-y-4"
                    >
                      <div className="flex items-start justify-between gap-4 pb-4 border-b border-line">
                        <div>
                          <h2 className="font-serif text-2xl font-semibold text-ink">
                            {isEn ? group.titleEn : group.titleFr}
                          </h2>
                          <p className="mt-1 text-[13.5px] text-ink-muted">
                            {isEn ? group.descEn : group.descFr}
                          </p>
                        </div>
                        <FileText className="w-5 h-5 text-accent shrink-0 mt-1" />
                      </div>
                      <ul className="space-y-2.5">
                        {(isEn ? group.itemsEn : group.itemsFr).map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-[14px] text-ink-muted leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-ink shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {page.slug === 'dossiers-thematiques' && (
                <div className="space-y-6">
                  {THEMATIC_DOSSIERS.map((dossier, i) => (
                    <article
                      key={i}
                      className="bg-white border border-line border-l-2 border-l-ink rounded-[2px] p-6 sm:p-8 space-y-3"
                    >
                      <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em]">
                        <span className="text-accent">
                          {isEn ? dossier.categoryEn : dossier.categoryFr}
                        </span>
                        <span className="text-ink/25">·</span>
                        <span className="text-ink-muted">
                          {isEn ? dossier.dateEn : dossier.dateFr}
                        </span>
                      </div>
                      <h2 className="font-serif text-2xl font-semibold text-ink leading-snug">
                        {isEn ? dossier.titleEn : dossier.titleFr}
                      </h2>
                      <p className="text-[14.5px] text-ink-muted leading-relaxed">
                        {isEn ? dossier.summaryEn : dossier.summaryFr}
                      </p>
                    </article>
                  ))}
                </div>
              )}

              {page.slug === 'calculs' && (
                <div className="space-y-8">
                  <div className="bg-white border border-line rounded-[2px] p-6 sm:p-8 space-y-3">
                    <h2 className="font-serif text-2xl font-semibold text-ink">
                      {isEn
                        ? 'Breakdown of property acquisition costs'
                        : 'Composition des frais d’acquisition immobilière'}
                    </h2>
                    <p className="text-[14px] text-ink-muted leading-relaxed">
                      {isEn
                        ? 'Around 80% of statutory acquisition costs consist of transfer taxes (DMTO) collected on behalf of the French State and local authorities. Regulated notarial emoluments typically represent 10% to 15% of the total.'
                        : 'Environ 80 % des frais dits « de notaire » correspondent aux droits de mutation à titre onéreux (DMTO) reversés à l’État et aux collectivités. Les émoluments du notaire représentent en moyenne 10 % à 15 % du montant total, auxquels s’ajoutent la contribution de sécurité immobilière (0,10 %) et les débours réels.'}
                    </p>
                  </div>
                  <NotaryFeeSimulator />
                </div>
              )}

              {page.slug === 'liens-utiles' && (
                <div className="bg-white border border-line rounded-[2px] divide-y divide-line">
                  {OFFICIAL_LINKS.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-4 p-6 hover:bg-paper transition-colors group"
                    >
                      <div className="space-y-1">
                        <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-accent">
                          {link.category}
                        </div>
                        <h2 className="font-serif text-xl font-semibold text-ink group-hover:text-accent transition-colors">
                          {isEn ? link.labelEn : link.labelFr}
                        </h2>
                        <p className="text-[13.5px] text-ink-muted">
                          {isEn ? link.descEn : link.descFr}
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-ink-muted group-hover:text-ink shrink-0 mt-1" />
                    </a>
                  ))}
                </div>
              )}

              {page.slug === 'satisfaction-client' && (
                <div className="max-w-3xl space-y-6 text-[15px] text-ink-muted leading-[1.8]">
                  <p>
                    {isEn
                      ? 'Client satisfaction is at the heart of our priorities, and measuring it is essential to continuously improve the quality of service we provide and remain attentive to your expectations.'
                      : 'La satisfaction de nos clients est au cœur de nos préoccupations, et il est important de pouvoir l’évaluer pour améliorer constamment la qualité du service que nous leur apportons et le rendre encore plus proche de leurs attentes.'}
                  </p>

                  <p>
                    {isEn
                      ? 'The quality of contact and exchanges we maintain with our clients is a priority at every stage of your file.'
                      : 'La qualité du contact et des échanges que nous entretenons avec notre clientèle est une priorité à chaque étape de votre dossier.'}
                  </p>

                  <p>
                    {isEn
                      ? 'Have you recently used the services of the Office? By taking a few minutes to share your feedback, you help us provide an ever more responsive and attentive service.'
                      : 'Vous avez récemment fait appel aux services de l’Office ? En prenant quelques minutes pour nous faire part de votre retour, vous nous aidez à vous proposer un service toujours plus performant.'}
                  </p>

                  <p>
                    {isEn
                      ? 'Your responses are processed strictly for statistical purposes and never individually. We guarantee that all information shared is treated in complete confidentiality.'
                      : 'Vos retours ne font l’objet que d’un traitement statistique et non individuel. Nous vous garantissons que les informations transmises sont traitées en toute confidentialité.'}
                  </p>

                  <p className="pt-2 text-[13.5px]">
                    {isEn ? (
                      <>
                        In accordance with Articles L. 612-1 and L. 616-1 of the French Consumer Code, you may also refer any unresolved dispute free of charge to the{' '}
                        <a
                          href="https://mediateur-notariat.notaires.fr"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink underline underline-offset-4 hover:text-accent"
                        >
                          Notarial Ombudsman
                        </a>
                        .
                      </>
                    ) : (
                      <>
                        Conformément aux articles L. 612-1 et L. 616-1 du Code de la consommation, vous pouvez également saisir gratuitement le{' '}
                        <a
                          href="https://mediateur-notariat.notaires.fr"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink underline underline-offset-4 hover:text-accent"
                        >
                          Médiateur du notariat
                        </a>
                        .
                      </>
                    )}
                  </p>
                </div>
              )}

              {page.slug === 'politique-tarifaire' && (
                <div className="max-w-3xl space-y-10">
                  <div className="space-y-3">
                    <h2 className="font-serif text-2xl font-semibold text-ink">
                      {isEn
                        ? 'Regulated emoluments (Art. L. 444-4 & A444-91 C. com.)'
                        : 'Émoluments réglementés (Art. L. 444-4 & A444-91 C. com.)'}
                    </h2>
                    <p className="text-[15px] text-ink-muted leading-[1.8]">
                      {isEn
                        ? 'Notarial acts subject to the statutory tariff (real estate sales, gifts, estate settlements, marriage contracts) follow a uniform national scale fixed by decree. Transfer taxes (DMTO), land registry fees (0.10%), and disbursements are not negotiable.'
                        : 'Les actes soumis au tarif réglementé (ventes immobilières, donations, successions, contrats de mariage) obéissent à un barème national unique fixé par décret. Les droits d’enregistrement (DMTO), la contribution de sécurité immobilière (0,10 %) et les débours ne font l’objet d’aucune négociation.'}
                    </p>
                  </div>

                  <div className="pt-8 border-t border-line space-y-3">
                    <h2 className="font-serif text-2xl font-semibold text-ink">
                      {isEn
                        ? 'Statutory discount policy (Art. A444-174 C. com.)'
                        : 'Politique de remise sur émoluments (Art. A444-174 C. com.)'}
                    </h2>
                    <ul className="space-y-3 text-[15px] text-ink-muted leading-[1.8] list-disc pl-5">
                      <li>
                        {isEn
                          ? 'Up to 20% discount strictly on the portion of emoluments calculated on asset brackets of €100,000 or more (applied equally to all clients in identical situations).'
                          : 'Remise plafonnée à 20 % exclusivement sur la part d’émoluments calculée sur les tranches d’assiette supérieures ou égales à 100 000 € (appliquée de manière uniforme à tous les clients placés dans la même situation).'}
                      </li>
                      <li>
                        {isEn
                          ? 'Up to 40% on qualifying brackets ≥ €10M (non-residential property, social housing, or Dutreil Pact share transfers under Art. 787 B/C CGI).'
                          : 'Remise jusqu’à 40 % sur les tranches d’assiette supérieures ou égales à 10 millions d’euros pour les actes éligibles (biens non résidentiels, logement social ou transmissions Pacte Dutreil).'}
                      </li>
                    </ul>
                  </div>

                  <div className="pt-8 border-t border-line space-y-3">
                    <h2 className="font-serif text-2xl font-semibold text-ink">
                      {isEn
                        ? 'Non-regulated advisory fees'
                        : 'Honoraires libres (prestations non tarifées)'}
                    </h2>
                    <p className="text-[15px] text-ink-muted leading-[1.8]">
                      {isEn
                        ? 'For non-regulated services (corporate structuring, wealth audits, real estate negotiation, commercial leases), a written fee agreement is signed prior to any engagement.'
                        : 'Pour les prestations hors tarif réglementé (conseil patrimonial approfondi, négociation immobilière, secrétariat juridique de sociétés, baux commerciaux), une convention d’honoraires écrite et chiffrée est soumise à votre accord préalable.'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Colonne latérale */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-line border-t-2 border-t-ink rounded-[2px] p-6 space-y-4">
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {isEn ? 'Need assistance?' : 'Besoin d’un renseignement ?'}
                </h3>
                <p className="text-[13.5px] text-ink-muted leading-relaxed">
                  {isEn
                    ? 'Book an appointment at our Place Vendôme office or by video conference.'
                    : 'Prenez rendez-vous à l’étude Place Vendôme ou en visioconférence pour un accompagnement personnalisé.'}
                </p>
                <Link
                  href="/rendez-vous"
                  className="inline-flex items-center justify-center gap-2 w-full bg-ink hover:bg-info text-white px-5 py-3 rounded-lg text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{isEn ? 'Book an appointment' : 'Prendre rendez-vous'}</span>
                </Link>
              </div>

              <div className="bg-white border border-line rounded-[2px] p-6 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted pb-2 border-b border-line">
                  {isEn ? 'Tools & Fees' : 'Outils et Tarifs'}
                </div>
                <ul className="divide-y divide-line">
                  <li>
                    <Link
                      href="/rendez-vous"
                      className="flex items-center justify-between py-3 text-[13.5px] font-medium text-ink hover:text-accent transition-colors"
                    >
                      <span>{isEn ? 'Appointment Booking' : 'Prise de RDV'}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-ink-muted" />
                    </Link>
                  </li>
                  {otherPages.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/outils/${other.slug}`}
                        className="flex items-center justify-between py-3 text-[13.5px] font-medium text-ink hover:text-accent transition-colors"
                      >
                        <span>{isEn ? other.shortTitleEn : other.shortTitleFr}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-ink-muted" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
