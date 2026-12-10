'use client';

import React, { useState, useMemo } from 'react';
import { Calculator, ShieldCheck, ArrowRight, Info, CheckCircle2, Home, Scale } from 'lucide-react';
import { Link } from '@/i18n/routing';

function computeDirectLineTax(taxable: number): number {
  if (taxable <= 0) return 0;
  const brackets = [
    { limit: 8072, rate: 0.05 },
    { limit: 12109, rate: 0.1 },
    { limit: 15932, rate: 0.15 },
    { limit: 552324, rate: 0.2 },
    { limit: 902838, rate: 0.3 },
    { limit: 1805677, rate: 0.4 },
    { limit: Infinity, rate: 0.45 },
  ];
  let tax = 0;
  let prev = 0;
  for (const b of brackets) {
    if (taxable <= prev) break;
    const slice = Math.min(taxable, b.limit) - prev;
    tax += slice * b.rate;
    prev = b.limit;
  }
  return Math.round(tax);
}

export function NotaryFeeSimulator() {
  const [activeTab, setActiveTab] = useState<'acquisition' | 'succession'>('acquisition');

  // Tab 1: Frais d'acquisition
  const [propertyPrice, setPropertyPrice] = useState<number>(450000);
  const [propertyType, setPropertyType] = useState<'ancien' | 'neuf'>('ancien');

  // Tab 2: Droits de succession / donation (ligne directe)
  const [assetValue, setAssetValue] = useState<number>(300000);
  const [relation, setRelation] = useState<'enfant' | 'conjoint' | 'frere'>('enfant');

  const calculation = useMemo(() => {
    const price = Math.max(0, propertyPrice);
    const taxesRate = propertyType === 'ancien' ? 0.058 : 0.00715;
    const taxes = Math.round(price * taxesRate);

    let emolumentsHT = 0;
    if (price > 0) {
      const t1 = Math.min(price, 6500) * 0.0387;
      const t2 = Math.max(0, Math.min(price, 17000) - 6500) * 0.01596;
      const t3 = Math.max(0, Math.min(price, 60000) - 17000) * 0.01064;
      const t4 = Math.max(0, price - 60000) * 0.00799;
      emolumentsHT = t1 + t2 + t3 + t4;
    }
    const emolumentsTTC = Math.round(emolumentsHT * 1.2);
    const debours = propertyType === 'ancien' ? 1200 : 900;
    const csi = Math.max(15, Math.round(price * 0.001));
    const total = taxes + emolumentsTTC + debours + csi;
    const percentage = price > 0 ? ((total / price) * 100).toFixed(1) : '0';

    return { taxes, emolumentsTTC, debours, csi, total, percentage };
  }, [propertyPrice, propertyType]);

  const successionCalc = useMemo(() => {
    const val = Math.max(0, assetValue);
    if (relation === 'conjoint') {
      return { allowance: val, taxable: 0, tax: 0, net: val };
    }
    if (relation === 'enfant') {
      const allowance = 100000;
      const taxable = Math.max(0, val - allowance);
      const tax = computeDirectLineTax(taxable);
      return { allowance, taxable, tax, net: Math.max(0, val - tax) };
    }
    // Frère / Sœur (barème légal 2 tranches : 35% <= 24 430 €, 45% au-delà, abattement 15 932 €)
    const allowance = 15932;
    const taxable = Math.max(0, val - allowance);
    const tax = Math.round(
      taxable <= 24430
        ? taxable * 0.35
        : 24430 * 0.35 + (taxable - 24430) * 0.45
    );
    return { allowance, taxable, tax, net: Math.max(0, val - tax) };
  }, [assetValue, relation]);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-lg relative overflow-hidden space-y-6">
      {/* Onglets de simulateur */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choix du simulateur">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'acquisition'}
            onClick={() => setActiveTab('acquisition')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'acquisition'
                ? 'bg-[#0B1938] text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Home className="w-4 h-4 text-[#D4B483]" />
            <span>Frais d&apos;acquisition immobilière</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'succession'}
            onClick={() => setActiveTab('succession')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'succession'
                ? 'bg-[#0B1938] text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Scale className="w-4 h-4 text-[#D4B483]" />
            <span>Droits de succession / donation</span>
          </button>
        </div>

        <span className="bg-[#F9F5EE] text-[#0B1938] border border-[#D4B483]/60 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
          Barème Légal
        </span>
      </div>

      {activeTab === 'acquisition' ? (
        <>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Calculator className="w-4 h-4" />
              <span>Outil d&apos;Aide à la Décision</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5">
              Simulateur des Frais d&apos;Acquisition Immobilière
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              En France, les frais dits « de notaire » sont fixés par le Code de commerce. Plus de{' '}
              <strong className="text-slate-900">80 % de cette somme</strong> est reversée au Trésor Public.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                  Type de bien immobilier
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPropertyType('ancien')}
                    className={`px-4 py-3.5 rounded-xl text-sm font-bold border-2 transition-all cursor-pointer ${
                      propertyType === 'ancien'
                        ? 'bg-[#0B1938] text-white border-[#0B1938] shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#D4B483]'
                    }`}
                  >
                    Bien Ancien
                  </button>
                  <button
                    type="button"
                    onClick={() => setPropertyType('neuf')}
                    className={`px-4 py-3.5 rounded-xl text-sm font-bold border-2 transition-all cursor-pointer ${
                      propertyType === 'neuf'
                        ? 'bg-[#0B1938] text-white border-[#0B1938] shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#D4B483]'
                    }`}
                  >
                    Bien Neuf (VEFA)
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="sim-price" className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Prix du bien immobilier
                  </label>
                  <span className="font-mono text-lg sm:text-xl font-bold text-[#0B1938] bg-[#F9F5EE] px-3 py-1 rounded-lg border border-[#D4B483]/50 tabular-nums">
                    {propertyPrice.toLocaleString('fr-FR')} €
                  </span>
                </div>
                <input
                  id="sim-price"
                  type="range"
                  min={50000}
                  max={3000000}
                  step={10000}
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0B1938]"
                />
                <div className="flex justify-between text-xs font-medium text-slate-500 mt-1.5">
                  <span>50 000 €</span>
                  <span>1,5 M€</span>
                  <span>3 M€</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-2.5 leading-relaxed">
                <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <span>
                  Estimation indicative hors frais de garantie bancaire (hypothèque) ou négociation immobilière éventuelle.
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-slate-50/90 rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-slate-600 block">
                      Total Estimé des Frais
                    </span>
                    <div className="font-sans text-3xl sm:text-4xl font-extrabold text-slate-950 mt-1 tabular-nums">
                      {calculation.total.toLocaleString('fr-FR')} €
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 bg-[#0B1938] text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm tabular-nums">
                      <ShieldCheck className="w-4 h-4 text-[#D4B483]" />
                      soit ~{calculation.percentage} %
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between items-center gap-3 text-slate-800">
                    <span className="flex items-start gap-2 font-medium min-w-0 flex-1">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <span>Droits de mutation &amp; taxes Trésor Public :</span>
                    </span>
                    <span className="font-mono font-bold text-slate-950 whitespace-nowrap tabular-nums">
                      {calculation.taxes.toLocaleString('fr-FR')}&nbsp;€
                    </span>
                  </div>

                  <div className="flex justify-between items-center gap-3 text-slate-800">
                    <span className="flex items-start gap-2 font-medium min-w-0 flex-1">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <span>Émoluments réglementés de l’office (TTC) :</span>
                    </span>
                    <span className="font-mono font-bold text-slate-950 whitespace-nowrap tabular-nums">
                      {calculation.emolumentsTTC.toLocaleString('fr-FR')}&nbsp;€
                    </span>
                  </div>

                  <div className="flex justify-between items-center gap-3 text-slate-800">
                    <span className="flex items-start gap-2 font-medium min-w-0 flex-1">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <span>Formalités &amp; débours administratifs :</span>
                    </span>
                    <span className="font-mono font-bold text-slate-950 whitespace-nowrap tabular-nums">
                      {calculation.debours.toLocaleString('fr-FR')}&nbsp;€
                    </span>
                  </div>

                  <div className="flex justify-between items-center gap-3 text-slate-800">
                    <span className="flex items-start gap-2 font-medium min-w-0 flex-1">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <span>Contribution de Sécurité Immobilière (CSI) :</span>
                    </span>
                    <span className="font-mono font-bold text-slate-950 whitespace-nowrap tabular-nums">
                      {calculation.csi.toLocaleString('fr-FR')}&nbsp;€
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/rendez-vous"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm uppercase tracking-wide px-5 py-3.5 sm:py-4 rounded-xl shadow-md transition-all text-center group"
                  >
                    <span>Obtenir une attestation pour mon dossier</span>
                    <ArrowRight className="w-4 h-4 text-white shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Scale className="w-4 h-4" />
              <span>Anticipation &amp; Transmission</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5">
              Estimateur des Droits de Succession ou Donation
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Calculez la part nette transmise et les droits fiscaux après abattement légal selon le lien de parenté (barème CGI art. 777).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                  Lien de parenté (par bénéficiaire)
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRelation('enfant')}
                    className={`px-3 py-3 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer ${
                      relation === 'enfant'
                        ? 'bg-[#0B1938] text-white border-[#0B1938] shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#D4B483]'
                    }`}
                  >
                    Enfant
                  </button>
                  <button
                    type="button"
                    onClick={() => setRelation('conjoint')}
                    className={`px-3 py-3 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer ${
                      relation === 'conjoint'
                        ? 'bg-[#0B1938] text-white border-[#0B1938] shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#D4B483]'
                    }`}
                  >
                    Conjoint / PACS
                  </button>
                  <button
                    type="button"
                    onClick={() => setRelation('frere')}
                    className={`px-3 py-3 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer ${
                      relation === 'frere'
                        ? 'bg-[#0B1938] text-white border-[#0B1938] shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#D4B483]'
                    }`}
                  >
                    Frère / Sœur
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="sim-asset" className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Part transmise (actif net)
                  </label>
                  <span className="font-mono text-lg sm:text-xl font-bold text-[#0B1938] bg-[#F9F5EE] px-3 py-1 rounded-lg border border-[#D4B483]/50 tabular-nums">
                    {assetValue.toLocaleString('fr-FR')} €
                  </span>
                </div>
                <input
                  id="sim-asset"
                  type="range"
                  min={20000}
                  max={2000000}
                  step={10000}
                  value={assetValue}
                  onChange={(e) => setAssetValue(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0B1938]"
                />
                <div className="flex justify-between text-xs font-medium text-slate-500 mt-1.5">
                  <span>20 000 €</span>
                  <span>1 M€</span>
                  <span>2 M€</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-2.5 leading-relaxed">
                <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <span>
                  En succession, le conjoint ou partenaire de PACS est exonéré de droits (hors donation entre vifs). Abattement parent/enfant : 100 000 € tous les 15 ans.
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-slate-50/90 rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-slate-600 block">
                      Droits Fiscaux Estimés
                    </span>
                    <div className="font-sans text-3xl sm:text-4xl font-extrabold text-slate-950 mt-1 tabular-nums">
                      {successionCalc.tax.toLocaleString('fr-FR')} €
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 bg-[#0B1938] text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm tabular-nums">
                      Net : {successionCalc.net.toLocaleString('fr-FR')} €
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between items-center gap-3 text-slate-800">
                    <span className="font-medium">Abattement légal applicable :</span>
                    <span className="font-mono font-bold text-slate-950 tabular-nums">
                      {successionCalc.allowance.toLocaleString('fr-FR')}&nbsp;€
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 text-slate-800">
                    <span className="font-medium">Base taxable après abattement :</span>
                    <span className="font-mono font-bold text-slate-950 tabular-nums">
                      {successionCalc.taxable.toLocaleString('fr-FR')}&nbsp;€
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/rendez-vous"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm uppercase tracking-wide px-5 py-3.5 sm:py-4 rounded-xl shadow-md transition-all text-center group"
                  >
                    <span>Optimiser ma transmission avec un notaire</span>
                    <ArrowRight className="w-4 h-4 text-white shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
