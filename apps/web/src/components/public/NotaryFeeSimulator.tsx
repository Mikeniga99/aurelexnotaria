'use client';

import React, { useMemo, useState } from 'react';
import { useLocale } from 'next-intl';

interface Bracket {
  min: number;
  max: number;
  rate: number;
  deduction: number;
  labelFr: string;
  labelEn: string;
}

const LPP_BRACKETS: Bracket[] = [
  { min: 0, max: 106346, rate: 0, deduction: 0, labelFr: 'jusqu’à 106 346,00 €', labelEn: 'up to €106,346.00' },
  { min: 106346.01, max: 145470, rate: 0.02, deduction: 2126.92, labelFr: 'de 106 346,01 à 145 470,00 €', labelEn: 'from €106,346.01 to €145,470.00' },
  { min: 145470.01, max: 198347, rate: 0.05, deduction: 6491.02, labelFr: 'de 145 470,01 à 198 347,00 €', labelEn: 'from €145,470.01 to €198,347.00' },
  { min: 198347.01, max: 330539, rate: 0.07, deduction: 10457.96, labelFr: 'de 198 347,01 à 330 539,00 €', labelEn: 'from €198,347.01 to €330,539.00' },
  { min: 330539.01, max: 660982, rate: 0.08, deduction: 13763.35, labelFr: 'de 330 539,01 à 660 982,00 €', labelEn: 'from €330,539.01 to €660,982.00' },
  { min: 660982.01, max: 1150853, rate: 0.06, deduction: 0, labelFr: 'de 660 982,01 à 1 150 853,00 €', labelEn: 'from €660,982.01 to €1,150,853.00' },
  { min: 1150853.01, max: Infinity, rate: 0.075, deduction: 0, labelFr: 'plus de 1 150 853,01 €', labelEn: 'more than €1,150,853.01' },
];

export function NotaryFeeSimulator() {
  const locale = useLocale();
  const isEn = locale === 'en';

  const [location, setLocation] = useState<'continental' | 'autonomes'>('continental');
  const [objective, setObjective] = useState<'lpp' | 'secondaire' | 'terrain'>('lpp');
  const [propertyPrice, setPropertyPrice] = useState<number>(0);
  const [buyerAge, setBuyerAge] = useState<'>35' | '<35'>('>35');
  const [imtJovem, setImtJovem] = useState<'non' | 'oui'>('non');

  const calculation = useMemo(() => {
    const price = Math.max(0, propertyPrice);
    let imt = 0;

    if (buyerAge === '<35' && imtJovem === 'oui' && objective === 'lpp') {
      if (price <= 316772) {
        imt = 0;
      } else if (price <= 633453) {
        const taxableSlice = price - 316772;
        imt = Math.max(0, taxableSlice * 0.05);
      } else {
        imt = price * 0.075;
      }
    } else {
      if (price <= 106346) {
        imt = 0;
      } else if (price <= 145470) {
        imt = price * 0.02 - 2126.92;
      } else if (price <= 198347) {
        imt = price * 0.05 - 6491.02;
      } else if (price <= 330539) {
        imt = price * 0.07 - 10457.96;
      } else if (price <= 660982) {
        imt = price * 0.08 - 13763.35;
      } else if (price <= 1150853) {
        imt = price * 0.06;
      } else {
        imt = price * 0.075;
      }
    }

    imt = Math.max(0, Math.round(imt));
    const stampDuty = Math.round(price * 0.008);
    const total = imt + stampDuty;

    return { imt, stampDuty, total };
  }, [propertyPrice, buyerAge, imtJovem, objective]);

  const formatCurrency = (val: number) => {
    return val.toLocaleString(isEn ? 'en-US' : 'fr-FR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + ' €';
  };

  const objectiveLabel =
    objective === 'lpp'
      ? isEn ? 'Primary and permanent residence' : 'Logement propre et permanent'
      : objective === 'secondaire'
      ? isEn ? 'Secondary residence' : 'Résidence secondaire'
      : isEn ? 'Building land' : 'Terrain à bâtir';

  return (
    <div className="space-y-12">
      <div className="space-y-2">
        <p className="font-serif text-xl sm:text-2xl font-semibold text-ink">
          {isEn ? 'Dear citizen,' : 'Cher citoyen,'}
        </p>
        <p className="text-sm sm:text-base text-ink-muted">
          {isEn
            ? 'Find out how much tax you will have to pay when acquiring your property'
            : 'Découvrez combien d’impôt vous devrez payer lors de l’acquisition de votre bien'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Formulaire avec cadre arrondi */}
        <div className="lg:col-span-6 bg-white border border-slate-300 rounded-xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-ink">
              {isEn ? 'Location of the property' : 'Emplacement de la propriété'}
            </label>
            <div className="relative">
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value as any)}
                className="w-full bg-paper border border-line rounded-lg px-4 py-3.5 text-sm text-ink font-normal appearance-none focus:outline-none focus:border-ink transition-colors pr-10"
              >
                <option value="continental">{isEn ? 'Continental Portugal' : 'Portugal continental'}</option>
                <option value="autonomes">{isEn ? 'Autonomous Regions' : 'Régions Autonomes'}</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-ink-muted">
                ▼
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-ink">
              {isEn ? 'Property objective' : 'Objectif de la propriété'}
            </label>
            <div className="relative">
              <select
                value={objective}
                onChange={(e) => setObjective(e.target.value as any)}
                className="w-full bg-paper border border-line rounded-lg px-4 py-3.5 text-sm text-ink font-normal appearance-none focus:outline-none focus:border-ink transition-colors pr-10"
              >
                <option value="lpp">{isEn ? 'Primary and permanent residence' : 'Logement propre et permanent'}</option>
                <option value="secondaire">{isEn ? 'Secondary residence' : 'Résidence secondaire'}</option>
                <option value="terrain">{isEn ? 'Building land' : 'Terrain à bâtir'}</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-ink-muted">
                ▼
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="price-property-input" className="block text-xs font-semibold text-ink">
              {isEn ? 'Property price' : 'Prix de la propriété'}
            </label>
            <div className="relative">
              <input
                id="price-property-input"
                type="number"
                min={0}
                step={1000}
                placeholder=""
                value={propertyPrice || ''}
                onChange={(e) => setPropertyPrice(Math.max(0, Number(e.target.value)))}
                className="w-full bg-paper border border-line rounded-lg px-4 py-3.5 text-sm text-ink font-normal focus:outline-none focus:border-ink transition-colors pr-10 tabular-nums"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted font-serif">€</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-ink">
              {isEn ? 'What is the buyer’s age?' : 'Quel est l’âge de l’acheteur ?'}
            </label>
            <div className="relative">
              <select
                value={buyerAge}
                onChange={(e) => setBuyerAge(e.target.value as any)}
                className="w-full bg-paper border border-line rounded-lg px-4 py-3.5 text-sm text-ink font-normal appearance-none focus:outline-none focus:border-ink transition-colors pr-10"
              >
                <option value=">35">{isEn ? 'Over 35 years old' : 'Plus de 35 ans'}</option>
                <option value="<35">{isEn ? 'Under 35 years old' : 'Moins de 35 ans'}</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-ink-muted">
                ▼
              </div>
            </div>
          </div>

          {buyerAge === '<35' && objective === 'lpp' && (
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-semibold text-ink">
                {isEn ? 'Do you meet all other conditions to benefit from IMT Jovem?' : 'Remplissez-vous toutes les autres conditions pour bénéficier d’IMT Jovem ?'}
              </label>
              <div className="relative">
                <select
                  value={imtJovem}
                  onChange={(e) => setImtJovem(e.target.value as any)}
                  className="w-full bg-paper border border-line rounded-lg px-4 py-3.5 text-sm text-ink font-normal appearance-none focus:outline-none focus:border-ink transition-colors pr-10"
                >
                  <option value="non">{isEn ? 'No' : 'Non'}</option>
                  <option value="oui">{isEn ? 'Yes' : 'Oui'}</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-ink-muted">
                  ▼
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Résultat de la simulation */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-1">
            <h3 className="font-serif text-3xl font-normal text-ink">
              {isEn ? 'Simulation result' : 'Résultat de la simulation'}
            </h3>
            <p className="text-sm text-ink">
              {isEn ? 'Simplified table corresponding for IMT calculation for' : 'Tableau simplifié correspondant pour le calcul IMT pour'}
            </p>
          </div>

          <div className="bg-[#F0F4F8] border border-line rounded-xl p-6 space-y-2 shadow-xs">
            <span className="text-sm text-ink">
              {isEn ? 'Total payable' : 'Au total, vous allez payer'}
            </span>
            <div className="font-sans text-4xl sm:text-5xl font-bold text-ink tabular-nums">
              {formatCurrency(calculation.total)}
            </div>
          </div>

          <div className="space-y-2 text-sm text-ink pt-2 font-medium">
            <div>
              <span className="text-ink">Prix de l’immobilier :</span>{' '}
              <span className="tabular-nums">{formatCurrency(propertyPrice)}</span>
            </div>
            <div>
              <span className="text-ink">IMT :</span>{' '}
              <span className="tabular-nums">{formatCurrency(calculation.imt)}</span>
            </div>
            <div>
              <span className="text-ink">Droits de timbre :</span>{' '}
              <span className="tabular-nums">{formatCurrency(calculation.stampDuty)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tableau simplifié correspondant pour le calcul IMT */}
      <div className="bg-white border border-slate-300 rounded-xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1">
          <p className="text-sm text-ink">
            {isEn ? 'Simplified table corresponding for IMT calculation for' : 'Tableau simplifié correspondant pour le calcul IMT pour'}
          </p>
          <h3 className="font-serif text-2xl font-normal text-info">
            {objectiveLabel}
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-ink text-xs font-semibold uppercase tracking-wider text-ink">
                <th className="py-3 px-4">{isEn ? 'Property value' : 'Valeur du bien immobilier'}</th>
                <th className="py-3 px-4">{isEn ? 'Rate' : 'Taux'}</th>
                <th className="py-3 px-4 text-right">{isEn ? 'Deduction portion' : 'Portion à déduire'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-sm">
              {LPP_BRACKETS.map((b, idx) => {
                const isExempt = b.rate === 0;
                const isEven = idx % 2 === 0;
                return (
                  <tr key={idx} className={isEven ? 'bg-[#EDF3F8]/50' : 'bg-white'}>
                    <td className="py-4 px-4 text-ink">{isEn ? b.labelEn : b.labelFr}</td>
                    <td className="py-4 px-4 text-ink">{isExempt ? (isEn ? 'exempt' : 'exempté') : `${b.rate * 100}%`}</td>
                    <td className="py-4 px-4 text-right text-ink tabular-nums">
                      {b.deduction.toLocaleString(isEn ? 'en-US' : 'fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
