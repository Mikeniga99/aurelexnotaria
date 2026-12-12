import React from 'react';
import { ChevronDown } from 'lucide-react';

export function NotarialFaqSection({ isEn = false }: { isEn?: boolean }) {
  const faqs = isEn
    ? [
        {
          q: 'How long does a standard real estate sale take?',
          a: 'Between signing the preliminary sales agreement and the final authentic deed, allow an average of 2 to 3 months to obtain mortgage offers, urban pre-emption waivers, and land registry checks.',
        },
        {
          q: 'Are notarial fees identical across all French notary offices?',
          a: 'Yes. Regulated emoluments and transfer taxes (over 80% of the total) are fixed nationwide by the French Commercial Code.',
        },
        {
          q: 'Can I sign a deed remotely by power of attorney?',
          a: 'Yes. When an in-person visit is not possible, Aurelex Notaires arranges certified video consultations and electronic powers of attorney.',
        },
        {
          q: 'How do I submit my supporting documents before an appointment?',
          a: 'Once logged in, you can upload your ID, marital status, and property documents directly in the encrypted Client Portal (GED) for verification by our clerks.',
        },
        {
          q: 'What is the cost of an authentic will?',
          a: 'The regulated fees for drafting an authentic will are fixed by law at an affordable standard rate (approx. €116 excl. tax).',
        },
        {
          q: 'What is a Dutreil Pact and how does it reduce inheritance tax?',
          a: 'The Dutreil Pact grants a 75% tax exemption on the transmission of family business shares upon fulfilling holding and management commitments.',
        },
        {
          q: 'How is a succession settlement handled?',
          a: 'Settling an estate involves establishing the deed of notoriety, asset inventory, inheritance tax return, and final distribution among heirs.',
        },
        {
          q: 'What is the difference between manual gifts and partition-donations?',
          a: 'Manual gifts involve movable assets without notarial deeds, whereas partition-donations freeze the valuation of assets given to all children during your lifetime to prevent future disputes.',
        },
      ]
    : [
        {
          q: 'Quel est le délai moyen entre le compromis et la signature définitive d’une vente ?',
          a: 'Il faut compter en moyenne 2 à 3 mois entre la signature de l’avant-contrat et l’acte authentique de vente, le temps de purger les droits de préemption, d’obtenir les offres de prêt et les états hypothécaires.',
        },
        {
          q: 'Les frais de notaire sont-ils les mêmes d’une étude à l’autre ?',
          a: 'Oui. Les droits de mutation reversés à l’État et les émoluments réglementés sont identiques sur tout le territoire français et strictement encadrés par le Code de commerce.',
        },
        {
          q: 'Est-il possible de signer à distance ou par procuration ?',
          a: 'Oui. Si vous ne pouvez pas vous déplacer à l’office, nos notaires mettent en place une procuration authentique électronique ou un rendez-vous en visioconférence certifiée.',
        },
        {
          q: 'Comment transmettre mes pièces justificatives avant le rendez-vous ?',
          a: 'Depuis votre Espace Client sécurisé (GED), vous pouvez déposer votre pièce d’identité, vos justificatifs de domicile ou titres de propriété afin que notre secrétariat instruise votre dossier en amont.',
        },
        {
          q: 'Quel est le coût d’un testament authentique ?',
          a: 'Les émoluments de rédaction d’un testament authentique sont fixés par la loi et s’élèvent à un tarif réglementé accessible (environ 116 € HT).',
        },
        {
          q: 'Qu’est-ce qu’un pacte Dutreil et comment en bénéficier ?',
          a: 'Le pacte Dutreil permet de bénéficier d’une exonération de 75 % des droits de mutation lors de la transmission d’entreprises familiales sous conditions de conservation des titres.',
        },
        {
          q: 'Comment se déroule le règlement d’une succession ?',
          a: 'Le règlement comprend l’établissement de l’acte de notoriété, l’inventaire des biens, la déclaration fiscale de succession et le partage final entre les héritiers.',
        },
        {
          q: 'Quelle est la différence entre un don manuel et une donation-partage ?',
          a: 'Le don manuel porte sur des biens meubles sans formalité notariale (mais déclarable), tandis que la donation-partage fige la valeur des biens transmis entre tous les enfants de son vivant, évitant les conflits futurs.',
        },
      ];

  const leftColumn = faqs.slice(0, 4);
  const rightColumn = faqs.slice(4, 8);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <section id="faq" className="scroll-mt-24 py-16 lg:py-24 bg-white border-t border-slate-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8A6D3B]">
            {isEn ? 'Frequently Asked Questions' : 'Questions fréquentes'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            {isEn ? 'Key answers before your notarial deed' : 'Réponses essentielles avant votre acte'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden">
            {leftColumn.map((item, idx) => (
              <details key={idx} className="group p-5 sm:p-6">
                <summary className="flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-slate-950 cursor-pointer list-none">
                  <span>{item.q}</span>
                  <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-6">{item.a}</p>
              </details>
            ))}
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden">
            {rightColumn.map((item, idx) => (
              <details key={idx} className="group p-5 sm:p-6">
                <summary className="flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-slate-950 cursor-pointer list-none">
                  <span>{item.q}</span>
                  <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-6">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
