'use client';

import React, { useState, useMemo } from 'react';
import { Calculator, ShieldCheck, ArrowRight, Info, CheckCircle2, Home, Scale, Plus, Minus } from 'lucide-react';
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

  // Acquisition
  const [propertyPrice, setPropertyPrice] = useState<number>(450000);
  const [propertyType, setPropertyType] = useState<'ancien' | 'neuf'>('ancien');

  // Succession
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
    if (relation === 'conjoint') return { allowance: val, taxable: 0, tax: 0, net: val };
    if (relation === 'enfant') {
      const allowance = 100000;
      const taxable = Math.max(0, val - allowance);
      const tax = computeDirectLineTax(taxable);
      return { allowance, taxable, tax, net: Math.max(0, val - tax) };
    }
    const allowance = 15932;
    const taxable = Math.max(0, val - allowance);
    const tax = Math.round(taxable <= 24430 ? taxable * 0.35 : 24430 * 0.35 + (taxable - 24430) * 0.45);
    return { allowance, taxable, tax, net: Math.max(0, val - tax) };
  }, [assetValue, relation]);

  const TabButton = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`relative py-4 px-2 text-[11px] font-bold uppercase tracking-[0.25em] transition-all ${
        activeTab === id ? 'text-ink' : 'text-ink/30 hover:text-ink/60'
      }`}
    >
      <span className="flex items-center gap-3">
        <Icon className={`w-4 h-4 ${activeTab === id ? 'text-brass' : ''}`} />
        {label}
      </span>
      {activeTab === id && (
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-brass animate-in slide-in-from-left duration-300" />
      )}
    </button>
  );

  return (
    <div className="max-w-[1280px] mx-auto">
      <div className="bg-white rounded-[2rem] border border-line shadow-[0_40px_100px_-20px_rgba(14,34,68,0.08)] overflow-hidden">

        {/* Top Navigation Bar */}
        <div className="px-8 sm:px-12 border-b border-line bg-paper/30 flex flex-col sm:flex-row justify-between items-center">
          <div className="flex gap-8">
            <TabButton id="acquisition" label="Acquisition" icon={Home} />
            <TabButton id="succession" label="Succession" icon={Scale} />
          </div>
          <div className="py-4 hidden lg:block">
             <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-brass/20 bg-brass/5">
                <div className="w-1 h-1 rounded-full bg-brass" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-brass">Tarification Ministérielle</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">

          {/* Main Configurator */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 space-y-12">

            <div className="space-y-6">
              <h2 className="font-serif text-4xl sm:text-5xl text-ink leading-[1.1] tracking-tight">
                Estimez le coût <br />
                <span className="italic text-ink/40 font-normal">de votre futur acte.</span>
              </h2>
              <div className="h-px w-20 bg-brass/30" />
            </div>

            {activeTab === 'acquisition' ? (
              <div className="space-y-12">
                {/* Property Type Selection */}
                <div className="space-y-6">
                  <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink/30">Configuration du projet</label>
                  <div className="flex flex-wrap gap-4">
                    {[
                      { id: 'ancien', label: 'Bien Ancien', desc: 'Droits de mutation standards' },
                      { id: 'neuf', label: 'Bien Neuf', desc: 'TVA et frais réduits (VEFA)' }
                    ].map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setPropertyType(type.id as any)}
                        className={`flex-1 min-w-[200px] text-left p-6 rounded-2xl border-2 transition-all ${
                          propertyType === type.id
                            ? 'border-ink bg-ink text-white shadow-xl shadow-ink/10'
                            : 'border-line hover:border-brass/40 bg-white'
                        }`}
                      >
                        <span className="block font-bold text-sm mb-1">{type.label}</span>
                        <span className={`block text-[10px] uppercase tracking-wider ${propertyType === type.id ? 'text-white/40' : 'text-ink/40'}`}>
                          {type.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Input with Slider */}
                <div className="space-y-8 p-10 rounded-3xl bg-paper/40 border border-line/60">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                    <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink">Valeur Immobilière</label>
                    <div className="flex items-center gap-4">
                       <button onClick={() => setPropertyPrice(p => Math.max(50000, p - 10000))} className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-white transition-colors text-ink/40 hover:text-ink"><Minus className="w-4 h-4" /></button>
                       <div className="flex items-baseline gap-2 min-w-[180px] justify-center">
                          <span className="font-serif text-4xl font-bold text-ink tabular-nums">{propertyPrice.toLocaleString('fr-FR')}</span>
                          <span className="text-xl text-ink/30 font-serif">€</span>
                       </div>
                       <button onClick={() => setPropertyPrice(p => Math.min(3000000, p + 10000))} className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-white transition-colors text-ink/40 hover:text-ink"><Plus className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <input
                    type="range" min={50000} max={3000000} step={10000}
                    value={propertyPrice}
                    onChange={(e) => setPropertyPrice(Number(e.target.value))}
                    className="w-full h-1 bg-line rounded-lg appearance-none cursor-pointer accent-brass"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-12">
                <div className="space-y-6">
                  <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink/30">Bénéficiaire de la transmission</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {['enfant', 'conjoint', 'frere'].map((rel) => (
                      <button
                        key={rel}
                        onClick={() => setRelation(rel as any)}
                        className={`p-5 rounded-xl border-2 font-bold text-[13px] capitalize transition-all ${
                          relation === rel ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink/60'
                        }`}
                      >
                        {rel === 'frere' ? 'Frère / Sœur' : rel}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-8 p-10 rounded-3xl bg-paper/40 border border-line/60">
                   <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                    <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink">Valeur du Patrimoine</label>
                    <div className="flex items-baseline gap-2">
                          <span className="font-serif text-4xl font-bold text-ink tabular-nums">{assetValue.toLocaleString('fr-FR')}</span>
                          <span className="text-xl text-ink/30 font-serif">€</span>
                       </div>
                  </div>
                  <input
                    type="range" min={20000} max={2000000} step={10000}
                    value={assetValue}
                    onChange={(e) => setAssetValue(Number(e.target.value))}
                    className="w-full h-1 bg-line rounded-lg appearance-none cursor-pointer accent-brass"
                  />
                </div>
              </div>
            )}

            <div className="flex items-start gap-4 text-ink/50 italic text-sm border-l-2 border-brass/20 pl-6">
              <p>L&apos;estimation définitive dépendra des particularités de votre dossier (urbanisme, purges, garanties). Prenez contact avec l&apos;étude pour une attestation précise.</p>
            </div>
          </div>

          {/* Result Column (Official Certificate Style) */}
          <div className="lg:col-span-5 bg-paper-surface/50 p-8 sm:p-12 lg:p-16 flex flex-col justify-center items-center border-l border-line relative">

            <div className="w-full max-w-sm bg-white p-10 rounded-[1rem] shadow-[0_20px_50px_-10px_rgba(14,34,68,0.12)] border border-line relative overflow-hidden">
               {/* Decorative border inside */}
               <div className="absolute inset-2 border border-brass/10 pointer-events-none rounded-[calc(1rem-8px)]" />

               <div className="text-center space-y-8 relative z-10">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink/40">Montant total des frais</span>
                    <div className="flex flex-col items-center">
                       <span className="font-serif text-6xl font-bold text-ink tabular-nums">
                        {activeTab === 'acquisition' ? calculation.total.toLocaleString('fr-FR') : successionCalc.tax.toLocaleString('fr-FR')}
                       </span>
                       <span className="font-serif text-2xl text-brass italic">Euros</span>
                    </div>
                  </div>

                  <div className="h-px w-full bg-gradient-to-r from-transparent via-line to-transparent" />

                  <div className="space-y-5 text-left">
                    {activeTab === 'acquisition' ? (
                      <>
                        <div className="flex justify-between items-end">
                           <span className="text-[11px] font-bold uppercase text-ink/50 tracking-wider">Taxes État</span>
                           <span className="font-serif font-bold text-ink text-lg">{calculation.taxes.toLocaleString('fr-FR')} €</span>
                        </div>
                        <div className="flex justify-between items-end">
                           <span className="text-[11px] font-bold uppercase text-ink/50 tracking-wider">Émoluments Étude</span>
                           <span className="font-serif font-bold text-ink text-lg">{calculation.emolumentsTTC.toLocaleString('fr-FR')} €</span>
                        </div>
                        <div className="flex justify-between items-end">
                           <span className="text-[11px] font-bold uppercase text-ink/50 tracking-wider">Débours / CSI</span>
                           <span className="font-serif font-bold text-ink text-lg">{(calculation.debours + calculation.csi).toLocaleString('fr-FR')} €</span>
                        </div>
                      </>
                    ) : (
                       <>
                        <div className="flex justify-between items-end">
                           <span className="text-[11px] font-bold uppercase text-ink/50 tracking-wider">Abattement légal</span>
                           <span className="font-serif font-bold text-ink text-lg">{successionCalc.allowance.toLocaleString('fr-FR')} €</span>
                        </div>
                        <div className="flex justify-between items-end">
                           <span className="text-[11px] font-bold uppercase text-ink/50 tracking-wider">Net transmis</span>
                           <span className="font-serif font-bold text-success text-lg">{successionCalc.net.toLocaleString('fr-FR')} €</span>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="pt-6">
                    <Link
                      href="/rendez-vous"
                      className="w-full group relative inline-flex items-center justify-center gap-4 bg-ink text-white py-6 rounded-xl font-bold text-[11px] uppercase tracking-[0.25em] transition-all hover:bg-ink-deep shadow-xl shadow-ink/20 overflow-hidden"
                    >
                      <span className="relative z-10">Ouvrir mon dossier</span>
                      <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-2" />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                    </Link>
                    <div className="mt-6 flex items-center justify-center gap-2 opacity-30">
                       <ShieldCheck className="w-3.5 h-3.5" />
                       <span className="text-[9px] font-bold uppercase tracking-widest">Calcul certifié conforme</span>
                    </div>
                  </div>
               </div>
            </div>

            {/* Background Texture for the Right Column */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
          </div>

        </div>
      </div>
    </div>
  );
}
