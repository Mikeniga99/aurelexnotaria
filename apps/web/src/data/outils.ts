export type OutboundLink = {
  labelFr: string;
  labelEn: string;
  descFr: string;
  descEn: string;
  url: string;
  category: string;
};

export type OutilPageMeta = {
  slug:
    | 'telechargements'
    | 'dossiers-thematiques'
    | 'calculs'
    | 'liens-utiles'
    | 'satisfaction-client'
    | 'politique-tarifaire';
  titleFr: string;
  titleEn: string;
  shortTitleFr: string;
  shortTitleEn: string;
  eyebrowFr: string;
  eyebrowEn: string;
  subtitleFr: string;
  subtitleEn: string;
  img: string;
};

export const OUTILS_PAGES: OutilPageMeta[] = [
  {
    slug: 'telechargements',
    titleFr: 'Téléchargements utiles',
    titleEn: 'Useful Downloads & Checklists',
    shortTitleFr: 'Téléchargements utiles',
    shortTitleEn: 'Useful Downloads',
    eyebrowFr: 'Préparation de dossier',
    eyebrowEn: 'File Preparation',
    subtitleFr:
      'Listes officielles des pièces justificatives à réunir selon la nature de votre acte notarié.',
    subtitleEn:
      'Official document checklists to prepare ahead of your notarial deed.',
    img: '/images/rdv.webp',
  },
  {
    slug: 'dossiers-thematiques',
    titleFr: 'Dossiers thématiques',
    titleEn: 'Thematic Guides',
    shortTitleFr: 'Dossiers thématiques',
    shortTitleEn: 'Thematic Guides',
    eyebrowFr: 'Actualité juridique · Fin 2026',
    eyebrowEn: 'Legal Updates · Late 2026',
    subtitleFr:
      'Analyses pratiques des évolutions législatives, fiscales et immobilières du dernier trimestre 2026.',
    subtitleEn:
      'Practical analyses of legislative, tax, and real estate developments in late 2026.',
    img: '/images/etude_paris_realiste.jpg',
  },
  {
    slug: 'calculs',
    titleFr: 'Outils de calculs',
    titleEn: 'Fee Calculators',
    shortTitleFr: 'Outils de calculs',
    shortTitleEn: 'Calculators',
    eyebrowFr: 'Simulation réglementée',
    eyebrowEn: 'Statutory Estimation',
    subtitleFr:
      'Estimez vos frais d’acquisition immobilière : droits de mutation (DMTO), contribution de sécurité immobilière, débours et émoluments.',
    subtitleEn:
      'Estimate your property acquisition costs: transfer taxes, land registry fees, disbursements, and regulated emoluments.',
    img: '/images/immobilier.avif',
  },
  {
    slug: 'liens-utiles',
    titleFr: 'Liens utiles',
    titleEn: 'Useful Official Links',
    shortTitleFr: 'Liens utiles',
    shortTitleEn: 'Useful Links',
    eyebrowFr: 'Portails officiels & déontologie',
    eyebrowEn: 'Official Portals',
    subtitleFr:
      'Accès directs aux services publics, registres officiels, bases immobilières et instances de médiation du notariat.',
    subtitleEn:
      'Direct links to French public services, official registries, property databases, and notarial mediation.',
    img: '/images/accueil-hero-4.jpg',
  },
  {
    slug: 'satisfaction-client',
    titleFr: 'Satisfaction client',
    titleEn: 'Client Satisfaction & Quality',
    shortTitleFr: 'Satisfaction client',
    shortTitleEn: 'Client Satisfaction',
    eyebrowFr: 'Engagements de service',
    eyebrowEn: 'Service Standards',
    subtitleFr:
      'Suivi qualité, délais d’instruction, transparence des échanges et dispositifs d’écoute et de médiation.',
    subtitleEn:
      'Quality monitoring, processing timelines, transparent communication, and mediation channels.',
    img: '/images/etudes-notariales.jpg',
  },
  {
    slug: 'politique-tarifaire',
    titleFr: 'Politique tarifaire',
    titleEn: 'Fee & Pricing Policy',
    shortTitleFr: 'Politique tarifaire',
    shortTitleEn: 'Fee Policy',
    eyebrowFr: 'Article L. 444-4 & A444-174 C. com.',
    eyebrowEn: 'Statutory Fee Schedule',
    subtitleFr:
      'Transparence complète sur les émoluments réglementés, les remises applicables et les honoraires libres de l’étude.',
    subtitleEn:
      'Full transparency on regulated emoluments, applicable statutory discounts, and non-regulated fees.',
    img: '/images/accueil-hero-2.jpeg',
  },
];

export function getOutilBySlug(slug: string): OutilPageMeta | undefined {
  return OUTILS_PAGES.find((p) => p.slug === slug);
}

export const CHECKLIST_DOWNLOADS = [
  {
    id: 'vente-immobiliere',
    titleFr: 'Vente ou acquisition immobilière',
    titleEn: 'Property Sale or Acquisition',
    descFr: 'Pièces d’état civil, titre de propriété, diagnostics techniques obligatoires (DPE, amiante, plomb, ERP) et dossier loi ALUR.',
    descEn: 'Civil status documents, title deed, mandatory technical diagnostics, and condominium records.',
    itemsFr: [
      'Pièce d’identité en cours de validité et justificatif de domicile de moins de 3 mois',
      'Livret de famille, contrat de mariage ou convention de PACS',
      'Titre de propriété antérieur et derniers avis de taxe foncière',
      'Dossier de diagnostic technique complet (DPE, audit énergétique si applicable, ERP)',
      'Trois derniers procès-verbaux d’assemblée générale et état daté (copropriété)',
    ],
    itemsEn: [
      'Valid ID and proof of address under 3 months old',
      'Family record book, marriage contract, or civil partnership agreement',
      'Prior title deed and recent property tax notices',
      'Complete technical diagnostic file (energy performance, risk statement)',
      'Last three AGM minutes and condominium financial statement',
    ],
  },
  {
    id: 'succession',
    titleFr: 'Règlement de succession',
    titleEn: 'Estate Settlement',
    descFr: 'Documents requis pour l’ouverture du dossier successoral, l’acte de notoriété et la déclaration fiscale.',
    descEn: 'Documents required to open an estate file, establish heirship, and file tax returns.',
    itemsFr: [
      'Acte de décès et livret de famille du défunt',
      'Testament éventuel ou acte de donation entre époux',
      'Relevés de comptes bancaires, livrets et contrats d’assurance-vie au jour du décès',
      'Titres de propriété des biens immobiliers et cartes grises des véhicules',
      'Factures de frais funéraires et justificatifs du passif éventuel',
    ],
    itemsEn: [
      'Death certificate and deceased’s family record book',
      'Any will or spousal gift deed',
      'Bank account, savings, and life insurance statements as of date of death',
      'Real estate title deeds and vehicle registration documents',
      'Funeral invoices and proof of any outstanding liabilities',
    ],
  },
  {
    id: 'mariage-pacs',
    titleFr: 'Contrat de mariage ou convention de PACS',
    titleEn: 'Marriage Contract or Civil Partnership',
    descFr: 'Justificatifs nécessaires à la rédaction d’un contrat sur mesure avant célébration ou enregistrement.',
    descEn: 'Supporting documents required to draft a tailored matrimonial or partnership agreement.',
    itemsFr: [
      'Copies intégrales d’acte de naissance datant de moins de 3 mois',
      'Pièces d’identité des deux futurs époux ou partenaires',
      'Justificatif de domicile commun ou respectif',
      'Liste des biens propres ou dettes existantes à déclarer le cas échéant',
    ],
    itemsEn: [
      'Full birth certificate copies issued within the last 3 months',
      'Valid ID documents for both prospective spouses or partners',
      'Proof of joint or respective residence',
      'Schedule of separate assets or existing liabilities to declare if applicable',
    ],
  },
  {
    id: 'sci-entreprise',
    titleFr: 'Constitution de SCI ou opération sociétaire',
    titleEn: 'SCI Formation or Corporate Transaction',
    descFr: 'Éléments nécessaires à la rédaction des statuts et aux formalités d’immatriculation au Guichet Unique.',
    descEn: 'Required elements for articles of association and corporate registry filings.',
    itemsFr: [
      'Pièces d’identité et justificatifs de domicile de chaque associé et gérant',
      'Déclaration sur l’honneur de non-condamnation et de filiation du ou des gérants',
      'Justificatif de jouissance du siège social (bail, titre de propriété, domiciliation)',
      'Répartition du capital social et provenance des apports en numéraire ou en nature',
    ],
    itemsEn: [
      'ID documents and proof of address for each shareholder and manager',
      'Sworn declaration of non-conviction and parentage for managers',
      'Proof of registered office occupancy (lease, deed, or domiciliation)',
      'Share capital breakdown and source of cash or in-kind contributions',
    ],
  },
];

export const THEMATIC_DOSSIERS = [
  {
    dateFr: 'Octobre 2026',
    dateEn: 'October 2026',
    categoryFr: 'Successions & Indivisions',
    categoryEn: 'Estates & Co-ownership',
    titleFr: 'Réforme du partage judiciaire : déblocage des successions en indivision',
    titleEn: 'Judicial partition reform: unblocking stalled co-owned estates',
    summaryFr:
      'Le décret pris en octobre 2026 renforce les pouvoirs du juge commis face à l’inertie d’un coïndivisaire et fluidifie les procédures de partage devant le notaire afin de limiter l’enlisement des règlements successoraux.',
    summaryEn:
      'The October 2026 decree strengthens judicial oversight when a co-heir remains unresponsive, streamlining notary-led estate partitions and reducing delays.',
  },
  {
    dateFr: 'Échéance · 31 déc. 2026',
    dateEn: 'Deadline · Dec 31, 2026',
    categoryFr: 'Donations & Fiscalité',
    categoryEn: 'Gifts & Taxation',
    titleFr: 'Don familial de somme d’argent exonéré jusqu’à 100 000 € : fin du dispositif temporaire',
    titleEn: 'Tax-exempt family cash gift up to €100,000: end of temporary scheme',
    summaryFr:
      'Le dispositif exceptionnel d’exonération jusqu’à 100 000 € pour les dons familiaux affectés à l’achat d’une résidence principale neuve ou à des travaux de rénovation énergétique arrive à échéance le 31 décembre 2026. Les abattements classiques (100 000 € par enfant tous les 15 ans) restent inchangés.',
    summaryEn:
      'The temporary €100,000 tax exemption for family cash gifts dedicated to a new primary residence or energy renovation expires on December 31, 2026. Standard €100,000 per-child allowances every 15 years remain unchanged.',
  },
  {
    dateFr: 'Automne 2026',
    dateEn: 'Autumn 2026',
    categoryFr: 'Conjoncture Immobilière',
    categoryEn: 'Real Estate Market',
    titleFr: 'Note de conjoncture immobilière et « Grande Transmission » patrimoniale',
    titleEn: 'Real estate market outlook and intergenerational wealth transfer',
    summaryFr:
      'Les Notaires de France relèvent une stabilisation autour de 950 000 transactions dans l’ancien sur 12 mois glissants à l’automne 2026, tandis qu’environ 4 logements anciens sur 10 changent désormais de mains via une succession ou une donation.',
    summaryEn:
      'French notaries report stabilization around 950,000 existing-home transactions over a rolling 12-month period in autumn 2026, while roughly 4 in 10 existing homes change hands through inheritance or gift.',
  },
  {
    dateFr: 'Décembre 2026',
    dateEn: 'December 2026',
    categoryFr: 'Droit de la Famille',
    categoryEn: 'Family Law',
    titleFr: 'Les 2 Jours de la Famille : anticiper mariage, PACS et protection du conjoint',
    titleEn: 'Family Law Days: planning marriage, PACS, and spousal protection',
    summaryFr:
      'À l’occasion de l’édition des 9 et 10 décembre 2026 organisée par le Conseil supérieur du notariat, l’étude rappelle l’importance de l’audit matrimonial (régime légal vs séparation de biens, donation entre époux, mandat de protection future).',
    summaryEn:
      'Following the December 9–10, 2026 initiative led by the High Council of Notaries, our firm highlights the value of periodic matrimonial and protection reviews.',
  },
];

export const OFFICIAL_LINKS: OutboundLink[] = [
  {
    labelFr: 'Notaires de France',
    labelEn: 'Notaires de France',
    descFr: 'Portail officiel du Conseil supérieur du notariat : fiches pratiques, annuaire et barèmes.',
    descEn: 'Official portal of the French High Council of Notaries: guides, directory, and fee schedules.',
    url: 'https://www.notaires.fr',
    category: 'Institutionnel',
  },
  {
    labelFr: 'Médiateur du notariat',
    labelEn: 'Notarial Ombudsman',
    descFr: 'Dispositif gratuit de médiation de la consommation (art. L. 612-1 C. consom.).',
    descEn: 'Free statutory consumer mediation service for notarial matters.',
    url: 'https://mediateur-notariat.notaires.fr',
    category: 'Médiation',
  },
  {
    labelFr: 'Notaires du Grand Paris',
    labelEn: 'Notaries of Greater Paris',
    descFr: 'Chambre des Notaires de Paris — indices des prix immobiliers et actualités franciliennes.',
    descEn: 'Paris Chamber of Notaries — regional real estate price indices and updates.',
    url: 'https://www.notaires.paris',
    category: 'Chambre',
  },
  {
    labelFr: 'Service-Public.fr',
    labelEn: 'Service-Public.fr',
    descFr: 'Site officiel de l’administration française (état civil, successions, impôts locaux).',
    descEn: 'Official French public administration portal.',
    url: 'https://www.service-public.fr',
    category: 'Administration',
  },
  {
    labelFr: 'Cadastre.gouv.fr',
    labelEn: 'Cadastre.gouv.fr',
    descFr: 'Consultation et édition gratuite des plans et références cadastrales des parcelles.',
    descEn: 'Official French land registry and cadastral map lookup.',
    url: 'https://www.cadastre.gouv.fr',
    category: 'Foncier',
  },
  {
    labelFr: 'Géorisques',
    labelEn: 'Géorisques',
    descFr: 'État des risques et pollutions (ERP) obligatoire pour toute vente ou location immobilière.',
    descEn: 'Official natural and technological risk assessment portal.',
    url: 'https://www.georisques.gouv.fr',
    category: 'Urbanisme',
  },
];
