'use client';

import React, { useState } from 'react';
import { Link } from '@/i18n/routing';
import { CheckCircle2, FolderLock, Calendar, ArrowRight } from 'lucide-react';

const CHECKLISTS = [
  {
    id: 'immobilier',
    label: 'Achat / Vente Immobilière',
    items: [
      'Pièce d’identité en cours de validité (CNI ou passeport)',
      'Justificatif de domicile de moins de 3 mois et RIB',
      'Titre de propriété, règlement de copropriété et derniers PV d’AG (vendeur)',
      'Dossier de diagnostics techniques (DDT) et avis de taxe foncière',
      'Offre de prêt bancaire ou attestation de financement (acquéreur)',
    ],
  },
  {
    id: 'succession',
    label: 'Succession / Donation',
    items: [
      'Acte de décès et livret de famille du défunt',
      'Pièces d’identité et justificatifs d’état civil des héritiers / donataires',
      'Testament ou donation entre époux éventuels',
      'Relevés de comptes bancaires, titres et contrats d’assurance-vie',
      'Titres de propriété et estimations des biens immobiliers',
    ],
  },
  {
    id: 'famille',
    label: 'Mariage / PACS',
    items: [
      'Pièces d’identité des deux futurs époux ou partenaires',
      'Actes de naissance de moins de 3 mois (copies intégrales)',
      'Justificatif de domicile commun ou respectif',
      'Liste des apports et dettes éventuels pour contrat de séparation/participation',
    ],
  },
  {
    id: 'entreprise',
    label: 'Entreprise / Pacte Dutreil',
    items: [
      'Extrait Kbis de moins de 3 mois et statuts à jour',
      'Derniers bilans comptables et liasse fiscale',
      'Répartition du capital social et registre des mouvements de titres',
      'Bail commercial ou titre de jouissance des locaux',
    ],
  },
];

export function PrepareAppointmentSection({ isEn = false }: { isEn?: boolean }) {
  const [selectedId, setSelectedId] = useState('immobilier');
  const active = CHECKLISTS.find((c) => c.id === selectedId) || CHECKLISTS[0];

  return (
    <section id="preparer-rdv" className="scroll-mt-24 py-16 lg:py-24 bg-[#F8FAFC] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8A6D3B]">
            {isEn ? 'Prepare your file' : 'Préparer votre rendez-vous'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            {isEn ? 'Required documents by deed type' : 'Les pièces à réunir selon votre démarche'}
          </h2>
          <p className="text-sm text-slate-600">
            {isEn
              ? 'Check the documents required before your consultation and upload them directly to your encrypted client portal.'
              : 'Consultez la liste des justificatifs utiles avant votre entretien et transmettez-les directement depuis votre espace client.'}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4">
            {CHECKLISTS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedId(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedId === tab.id
                    ? 'bg-[#0B1938] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <ul className="lg:col-span-8 space-y-3">
              {active.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-800">
                {isEn ? 'Digital Client Portal' : 'Transmission anticipée'}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isEn
                  ? 'Upload your PDF or image files securely so our clerks can review your file before the meeting.'
                  : 'Déposez vos justificatifs au format PDF ou image dans la GED sécurisée pour accélérer l’ouverture de votre dossier.'}
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href="/espace-client"
                  className="inline-flex items-center justify-center gap-2 bg-[#0B1938] hover:bg-[#060D1F] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
                >
                  <FolderLock className="w-4 h-4 text-[#D4B483]" />
                  <span>{isEn ? 'Open Client Portal (GED)' : 'Déposer mes pièces (GED)'}</span>
                </a>
                <Link
                  href="/rendez-vous"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
                >
                  <Calendar className="w-4 h-4 text-[#8A6D3B]" />
                  <span>{isEn ? 'Book consultation' : 'Prendre rendez-vous'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
