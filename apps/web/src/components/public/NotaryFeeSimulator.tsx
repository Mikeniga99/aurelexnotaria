'use client';

import React, { useMemo, useState } from 'react';
import { useLocale } from 'next-intl';
import { ArrowRight } from 'lucide-react';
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
  const locale = useLocale();
  const isEn = locale === 'en';
  const [activeTab, setActiveTab] = useState<'acquisition' | 'succession'>('acquisition');

  const [propertyPrice, setPropertyPrice] = useState<number>(450000);
  const [propertyType, setPropertyType] = useState<'ancien' | 'neuf'>('ancien');

  const [assetValue, setAssetValue] = useState<number>(300000);
  const [relation, setRelation] = useState<'enfant' | 'conjoint' | 'frere'>('enfant');

  const acquisitionCalc = useMemo(() => {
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
    const debours = price > 0 ? (propertyType === 'ancien' ? 1200 : 900) : 0;
    const csi = price > 0 ? Math.max(15, Math.round(price * 0.001)) : 0;
    const total = taxes + emolumentsTTC + debours + csi;
    const percentage = price > 0 ? ((total / price) * 100).toFixed(1) : '0.0';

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
    const allowance = 15932;
    const taxable = Math.max(0, val - allowance);
    const tax = Math.round(
      taxable <= 24430 ? taxable * 0.35 : 24430 * 0.35 + (taxable - 24430) * 0.45
    );
    return { allowance, taxable, tax, net: Math.max(0, val - tax) };
  }, [assetValue, relation]);

  const currentAmount = activeTab === 'acquisition' ? propertyPrice : assetValue;
  const setCurrentAmount = activeTab === 'acquisition' ? setPropertyPrice : setAssetValue;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Onglets simples */}
      <div className="flex items-center gap-8 border-b border-line">
        <button
          type="button"
          onClick={() => setActiveTab('acquisition')}
          className={`pb-3.5 text-xs font-semibold uppercase tracking-[0.16em] border-b-2 transition-colors ${
            activeTab === 'acquisition'
              ? 'border-ink text-ink'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          Acquisition
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('succession')}
          className={`pb-3.5 text-xs font-semibold uppercase tracking-[0.16em] border-b-2 transition-colors ${
            activeTab === 'succession'
              ? 'border-ink text-ink'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          {isEn ? 'Inheritance' : 'Succession'}
        </button>
      </div>

      <div className="pt-8 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
        {/* Saisie libre sans cadres */}
        <div className="md:col-span-7 space-y-8">
          <div className="space-y-3">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              {activeTab === 'acquisition'
                ? isEn
                  ? 'Property type'
                  : 'Type de bien'
                : isEn
                  ? 'Relationship to deceased'
                  : 'Lien de parenté'}
            </span>

            {activeTab === 'acquisition' ? (
              <div className="inline-flex rounded-lg bg-paper-surface p-1 gap-1">
                {[
                  { id: 'ancien' as const, label: isEn ? 'Existing property' : 'Bien ancien' },
                  { id: 'neuf' as const, label: isEn ? 'New build (VEFA)' : 'Bien neuf (VEFA)' },
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setPropertyType(type.id)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      propertyType === type.id
                        ? 'bg-ink text-white'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="inline-flex flex-wrap rounded-lg bg-paper-surface p-1 gap-1">
                {[
                  { id: 'enfant' as const, label: isEn ? 'Child' : 'Enfant' },
                  { id: 'conjoint' as const, label: isEn ? 'Spouse / Partner' : 'Conjoint / Pacsé' },
                  { id: 'frere' as const, label: isEn ? 'Sibling' : 'Frère / Sœur' },
                ].map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => setRelation(rel.id)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      relation === rel.id
                        ? 'bg-ink text-white'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {rel.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <label
              htmlFor="sim-amount"
              className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
            >
              {activeTab === 'acquisition'
                ? isEn
                  ? 'Property price'
                  : 'Prix du bien'
                : isEn
                  ? 'Estate value'
                  : 'Montant transmis'}
            </label>

            <div className="flex items-baseline gap-2 border-b-2 border-ink pb-2">
              <input
                id="sim-amount"
                type="number"
                min={0}
                max={10000000}
                step={5000}
                value={currentAmount}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCurrentAmount(Number.isFinite(val) && val >= 0 ? val : 0);
                }}
                className="w-full bg-transparent font-serif text-3xl sm:text-4xl font-semibold text-ink tabular-nums focus:outline-none"
              />
              <span className="font-serif text-2xl text-ink-muted shrink-0">€</span>
            </div>

            <input
              type="range"
              min={50000}
              max={2000000}
              step={10000}
              value={Math.min(2000000, Math.max(50000, currentAmount))}
              onChange={(e) => setCurrentAmount(Number(e.target.value))}
              aria-label={
                activeTab === 'acquisition'
                  ? isEn
                    ? 'Property price'
                    : 'Prix du bien'
                  : isEn
                    ? 'Estate value'
                    : 'Montant transmis'
              }
              className="w-full h-1.5 bg-line rounded-lg appearance-none cursor-pointer accent-ink"
            />

            <div className="flex justify-between text-[11px] text-ink-muted tabular-nums">
              <span>50 000 €</span>
              <span>1 000 000 €</span>
              <span>2 000 000 €</span>
            </div>
          </div>

          <p className="text-xs text-ink-muted leading-relaxed">
            {isEn
              ? 'Indicative estimate based on the current French statutory scale.'
              : 'Estimation indicative selon le barème national en vigueur.'}
          </p>
        </div>

        {/* Résultat épuré sans encadré */}
        <div className="md:col-span-5 space-y-6">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              {activeTab === 'acquisition'
                ? isEn
                  ? 'Estimated total fees'
                  : 'Frais estimés'
                : isEn
                  ? 'Estimated inheritance tax'
                  : 'Droits estimés'}
            </div>
            <div className="mt-1 font-serif text-4xl sm:text-5xl font-semibold text-ink tabular-nums whitespace-nowrap">
              {(activeTab === 'acquisition'
                ? acquisitionCalc.total
                : successionCalc.tax
              ).toLocaleString(isEn ? 'en-US' : 'fr-FR')}{' '}
              €
            </div>
            {activeTab === 'acquisition' && (
              <div className="mt-1 text-xs text-ink-muted tabular-nums">
                {isEn
                  ? `Approximately ${acquisitionCalc.percentage}% of purchase price`
                  : `Soit environ ${acquisitionCalc.percentage} % du prix`}
              </div>
            )}
          </div>

          <div className="divide-y divide-line border-t border-b border-line">
            {activeTab === 'acquisition' ? (
              <>
                <div className="py-3 flex justify-between gap-4 text-sm">
                  <span className="text-ink-muted">
                    {isEn ? 'State transfer taxes (DMTO)' : 'Taxes État (DMTO)'}
                  </span>
                  <span className="font-semibold text-ink tabular-nums whitespace-nowrap">
                    {acquisitionCalc.taxes.toLocaleString(isEn ? 'en-US' : 'fr-FR')} €
                  </span>
                </div>
                <div className="py-3 flex justify-between gap-4 text-sm">
                  <span className="text-ink-muted">
                    {isEn ? 'Notarial emoluments (incl. VAT)' : 'Émoluments (TTC)'}
                  </span>
                  <span className="font-semibold text-ink tabular-nums whitespace-nowrap">
                    {acquisitionCalc.emolumentsTTC.toLocaleString(isEn ? 'en-US' : 'fr-FR')} €
                  </span>
                </div>
                <div className="py-3 flex justify-between gap-4 text-sm">
                  <span className="text-ink-muted">
                    {isEn ? 'Disbursements & Land Registry' : 'Débours & CSI'}
                  </span>
                  <span className="font-semibold text-ink tabular-nums whitespace-nowrap">
                    {(acquisitionCalc.debours + acquisitionCalc.csi).toLocaleString(
                      isEn ? 'en-US' : 'fr-FR'
                    )}{' '}
                    €
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="py-3 flex justify-between gap-4 text-sm">
                  <span className="text-ink-muted">
                    {isEn ? 'Statutory allowance' : 'Abattement légal'}
                  </span>
                  <span className="font-semibold text-ink tabular-nums whitespace-nowrap">
                    {successionCalc.allowance.toLocaleString(isEn ? 'en-US' : 'fr-FR')} €
                  </span>
                </div>
                <div className="py-3 flex justify-between gap-4 text-sm">
                  <span className="text-ink-muted">
                    {isEn ? 'Taxable share' : 'Part taxable'}
                  </span>
                  <span className="font-semibold text-ink tabular-nums whitespace-nowrap">
                    {successionCalc.taxable.toLocaleString(isEn ? 'en-US' : 'fr-FR')} €
                  </span>
                </div>
                <div className="py-3 flex justify-between gap-4 text-sm">
                  <span className="text-ink-muted">
                    {isEn ? 'Net transferred' : 'Net transmis'}
                  </span>
                  <span className="font-semibold text-success tabular-nums whitespace-nowrap">
                    {successionCalc.net.toLocaleString(isEn ? 'en-US' : 'fr-FR')} €
                  </span>
                </div>
              </>
            )}
          </div>

          <Link
            href="/rendez-vous"
            className="inline-flex items-center justify-center gap-2 w-full bg-ink hover:bg-info text-white py-3.5 px-5 rounded-lg text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
          >
            <span>{isEn ? 'Book an appointment' : 'Prendre rendez-vous'}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </div>
  );
}
