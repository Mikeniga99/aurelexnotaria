import React from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/routing';

interface OfficeWelcomeSectionProps {
  isEn: boolean;
}

export function OfficeWelcomeSection({ isEn }: OfficeWelcomeSectionProps) {
  return (
    <section
      aria-labelledby="office-welcome-heading"
      className="relative overflow-x-clip py-16 sm:py-20 lg:py-24 bg-paper border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Bande haute : ouverture éditoriale asymétrique + planche photographique et fiche d'accueil */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">
          {/* Colonne de gauche : titre monumental, intention, actions */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <h2
                id="office-welcome-heading"
                className="font-serif text-[clamp(2.75rem,5.2vw,4.6rem)] font-normal text-ink leading-[1.03] tracking-[-0.02em]"
              >
                {isEn ? 'Welcome to the Office' : 'Bienvenue à l’office'}
              </h2>
            </div>

            <div className="space-y-4 max-w-[46ch]">
              <p className="font-serif text-[22px] sm:text-[25px] text-ink leading-[1.36] tracking-[-0.01em]">
                {isEn
                  ? 'We advise individuals, families, and business owners at every stage of their real estate, family, and wealth projects.'
                  : 'Nous accompagnons particuliers, familles et dirigeants dans leurs projets immobiliers, familiaux et patrimoniaux.'}
              </p>

              <p className="text-[15px] text-ink-muted leading-[1.75]">
                {isEn
                  ? 'Before every signing, we take the time to listen to your situation and explain each commitment clearly.'
                  : 'Avant chaque signature, nous prenons le temps d’écouter votre situation et de vous expliquer clairement vos engagements.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
              <Link
                href="/etude"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-ink text-paper hover:bg-ink-deep active:bg-ink-deep rounded-[2px] text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200"
              >
                {isEn ? 'History of the office' : 'L’histoire de l’office'}
              </Link>

              <Link
                href="/equipe"
                className="inline-flex items-center min-h-[44px] px-1 text-[14px] font-medium text-ink hover:text-accent active:text-accent-hover underline underline-offset-[6px] decoration-line hover:decoration-accent transition-colors duration-200"
              >
                {isEn ? 'Meet the notaries' : 'Rencontrer les notaires'}
              </Link>
            </div>
          </div>

          {/* Colonne de droite : photographie 3:2 plein cadre + fiche d'accueil alignée sur fond papier-surface */}
          <figure className="lg:col-span-7 relative">
            {/* Aplat décalé couleur paper-surface créant une profondeur discrète sans ombre */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-4 -right-4 lg:-top-5 lg:-right-5 bottom-4 left-6 bg-paper-surface border border-line/80 rounded-[2px]"
            />

            <div className="relative bg-paper border border-line rounded-[2px] overflow-hidden">
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-paper-surface">
                <Image
                  src="/images/etudes-notariales.jpg"
                  alt={
                    isEn
                      ? 'Notarial deed signing at Aurelex Notaires Paris'
                      : 'Signature d’acte au sein de l’office Aurelex Notaires à Paris'
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Fiche d'accueil intégrée bord à bord sous la photographie */}
              <figcaption className="border-t-2 border-t-accent bg-paper px-5 py-4 sm:px-6 sm:py-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 sm:divide-x divide-line">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                      {isEn ? 'Consultations' : 'Accueil'}
                    </p>
                    <p className="mt-1 text-[14px] text-ink leading-snug">
                      {isEn
                        ? 'In-person or by video conference'
                        : 'À l’étude ou en visioconférence'}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-line sm:pt-0 sm:border-t-0 sm:pl-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                      {isEn ? 'Opening hours' : 'Horaires'}
                    </p>
                    <p className="mt-1 text-[14px] text-ink leading-snug tabular-nums">
                      {isEn ? 'Mon – Fri · 9:00 AM – 7:00 PM' : 'Lun – Ven · 9h00 – 19h00'}
                    </p>
                  </div>
                </div>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
