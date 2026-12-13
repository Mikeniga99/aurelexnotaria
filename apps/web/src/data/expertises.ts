export interface ExpertiseBranch {
  slug: string;
  titleFr: string;
  titleEn: string;
  shortTitleFr: string;
  shortTitleEn: string;
  eyebrowFr: string;
  eyebrowEn: string;
  subtitleFr: string;
  subtitleEn: string;
  descFr: string;
  descEn: string;
  introFr: string;
  introEn: string;
  img: string;
  prestationsFr: string[];
  prestationsEn: string[];
  approcheTitleFr: string;
  approcheTitleEn: string;
  approcheTextFr: string;
  approcheTextEn: string;
}

export const EXPERTISE_BRANCHES: ExpertiseBranch[] = [
  {
    slug: 'strategie-patrimoniale',
    titleFr: 'La stratégie patrimoniale',
    titleEn: 'Wealth Strategy',
    shortTitleFr: 'Stratégie patrimoniale',
    shortTitleEn: 'Asset Strategy',
    eyebrowFr: 'Pôle Conseil & Fiscalité',
    eyebrowEn: 'Advisory & Tax Practice',
    subtitleFr:
      '« Un Patrimoine, Une stratégie » : une analyse sur mesure pour structurer, optimiser et sécuriser vos objectifs à long terme.',
    subtitleEn:
      '"One Estate, One Strategy": tailored legal and tax structuring designed around your long-term objectives.',
    descFr:
      '« Un Patrimoine, Une stratégie »… telle est notre approche du conseil délivré à nos clients. Pour le patrimoine de chacun d’eux — quelle que soit sa taille ou son importance — correspond une stratégie qu’il convient d’analyser et de mettre en œuvre dans le respect de leurs objectifs.',
    descEn:
      '"One Estate, One Strategy"... this is our approach to advising our clients. For each estate, regardless of size or value, we analyze and implement a custom strategy aligned with personal goals.',
    introFr:
      'Chaque décision patrimoniale engage votre famille, votre fiscalité et la pérennité de vos actifs sur plusieurs décennies. Notre étude réalise un diagnostic global civil, fiscal et financier afin de bâtir un plan d’action cohérent, évolutif et juridiquement incontestable.',
    introEn:
      'Every wealth decision shapes your family, tax exposure, and asset longevity over decades. Our firm conducts a comprehensive civil, tax, and financial review to build a coherent and legally sound action plan.',
    img: '/images/strategie-patrimoine.webp',
    prestationsFr: [
      'Audit et bilan patrimonial global intégrant les aspects civils, fiscaux et successoraux.',
      'Stratégies d’optimisation de l’Impôt sur la Fortune Immobilière (IFI) et de la fiscalité des revenus fonciers.',
      'Démembrement temporaire ou viager de la propriété immobilière ou mobilière.',
      'Rédaction et révision de clauses bénéficiaires d’assurance-vie et de dispositions testamentaires.',
      'Accompagnement de l’expatriation et des patrimoines présentant un élément d’extranéité.',
    ],
    prestationsEn: [
      'Comprehensive wealth audit integrating civil, tax, and succession dimensions.',
      'Optimization strategies for real estate wealth tax (IFI) and rental income taxation.',
      'Temporary or lifetime dismemberment (usufruct / bare ownership) of real and financial assets.',
      'Drafting and review of life insurance beneficiary clauses and testamentary provisions.',
      'Advisory for expatriates and cross-border asset structuring.',
    ],
    approcheTitleFr: 'Une vision transversale et pérenne',
    approcheTitleEn: 'A transversal, long-term perspective',
    approcheTextFr:
      'Nous travaillons en étroite coordination avec vos conseils habituels (experts-comptables, avocats fiscalistes, banquiers privés) pour garantir la parfaite alignement entre stratégie juridique et réalité économique.',
    approcheTextEn:
      'We coordinate closely with your trusted advisors (accountants, tax lawyers, private bankers) to ensure seamless alignment between legal structure and economic goals.',
  },
  {
    slug: 'patrimoine',
    titleFr: 'Le Patrimoine',
    titleEn: 'Estate & Wealth',
    shortTitleFr: 'Patrimoine',
    shortTitleEn: 'Wealth & Estate',
    eyebrowFr: 'Pôle Organisation & Transmission',
    eyebrowEn: 'Structuring & Transfer Practice',
    subtitleFr:
      'Constituer, gérer, protéger et transmettre votre patrimoine en préservant son équilibre familial et fiscal.',
    subtitleEn:
      'Building, managing, protecting, and transferring your estate while preserving family and tax balance.',
    descFr:
      'Qu’il s’agisse de le constituer, de le transmettre ou de le protéger, le patrimoine est en constante évolution. Il existe de nombreux outils et techniques qui permettent de le gérer et de le transmettre en préservant son équilibre. Nous construirons avec vous un projet patrimonial sur-mesure et au long-terme.',
    descEn:
      'Whether creating, transferring, or protecting your wealth, an estate is constantly evolving. We build long-term, tailor-made strategies using balanced legal tools.',
    introFr:
      'Le droit civil et fiscal français offre des instruments puissants pour organiser la détention et la transmission de vos biens (sociétés civiles, donations graduelles ou résiduelles, démembrement). Nos notaires sélectionnent et rédigent les actes les mieux adaptés à votre situation.',
    introEn:
      'French civil and tax law provides powerful instruments to organize asset ownership and succession (civil companies, structured gifts, dismemberment). Our notaries draft the deeds best suited to your situation.',
    img: '/images/patrimoine.webp',
    prestationsFr: [
      'Constitution et gestion statutaire de sociétés civiles immobilières (SCI) et holdings patrimoniales.',
      'Anticipation successorale par donations simples, donations-partages ou donations avec réserve d’usufruit.',
      'Protection du conjoint survivant et des personnes vulnérables (mandat de protection future, mandat posthume).',
      'Arbitrages entre détention directe, indivision et structuration sociétaire.',
      'Accompagnement des dossiers patrimoniaux internationaux (règlements européens et conventions fiscales).',
    ],
    prestationsEn: [
      'Formation and governance of civil real estate companies (SCI) and holding structures.',
      'Succession planning through outright gifts, partition gifts, and usufruct reservations.',
      'Protection of surviving spouses and vulnerable individuals (future protection mandates).',
      'Structuring analysis comparing direct ownership, co-ownership, and corporate vehicles.',
      'Cross-border estate coordination under EU regulations and tax treaties.',
    ],
    approcheTitleFr: 'Préserver l’harmonie autant que la valeur',
    approcheTitleEn: 'Preserving harmony as much as value',
    approcheTextFr:
      'Au-delà de l’optimisation fiscale, la réussite d’une transmission repose sur l’équité, la lisibilité et l’adhésion des générations futures. Chaque acte est rédigé dans une logique de prévention durable des litiges.',
    approcheTextEn:
      'Beyond tax optimization, successful transfers rely on fairness, clarity, and alignment across generations. Every deed is drafted to prevent future disputes.',
  },
  {
    slug: 'entreprise',
    titleFr: 'L’Entreprise',
    titleEn: 'Corporate & Business',
    shortTitleFr: 'Entreprise',
    shortTitleEn: 'Corporate & Business',
    eyebrowFr: 'Pôle Droit des Affaires & Sociétés',
    eyebrowEn: 'Corporate & M&A Practice',
    subtitleFr:
      'Structuration juridique, gouvernance et transmission des entreprises pour dirigeants, repreneurs et investisseurs.',
    subtitleEn:
      'Legal structuring, governance, and business succession for executives, acquirers, and investors.',
    descFr:
      'L’entreprise est une composante sensible du patrimoine. Les opérations qui la concernent sont toujours particulières, techniques et doivent être structurées avec attention et précision. Nous savons que la volonté d’entreprendre est avant tout une aventure humaine : le désir de partager une même réussite. Nous vous aiderons à créer, structurer et transmettre votre entreprise…',
    descEn:
      'A business is a sensitive component of wealth requiring precise structuring. Entrepreneurship is a human adventure: we support you in creating, structuring, and transmitting your business.',
    introFr:
      'Labellisée dans l’accompagnement des dirigeants, l’étude Aurelex Notaires sécurise chaque étape de la vie de votre société : création, croissance externe, immobilier d’exploitation, pactes d’associés et transmission familiale ou à des tiers.',
    introEn:
      'Aurelex Notaires secures every stage of your company’s lifecycle: incorporation, acquisitions, operating real estate, shareholder agreements, and family or third-party succession.',
    img: '/images/entreprises.jpg',
    prestationsFr: [
      'Mise en place de pactes Dutreil (exonération de 75 % de la valeur des titres transmis sous conditions légales).',
      'Constitution de sociétés civiles et commerciales (SCI, SAS, SARL, holdings familiales) et refonte statutaire.',
      'Cession et acquisition de fonds de commerce, gestion du séquestre du prix et formalités d’opposition.',
      'Baux commerciaux, professionnels et baux à construction sécurisant l’exploitation.',
      'Gouvernance familiale, pactes d’actionnaires et articulation entre patrimoine privé et professionnel.',
    ],
    prestationsEn: [
      'Dutreil Pact structuring (75% tax exemption on qualifying business share transfers).',
      'Incorporation and amendments of civil and commercial entities (SCI, SAS, SARL, holdings).',
      'Sale and purchase of goodwill/businesses, escrow management, and statutory creditor filings.',
      'Commercial and professional leases securing operating premises.',
      'Family governance, shareholder agreements, and separation of personal and business assets.',
    ],
    approcheTitleFr: 'Réactivité et précision technique',
    approcheTitleEn: 'Responsiveness and technical precision',
    approcheTextFr:
      'Les opérations d’entreprise s’inscrivent dans des calendriers serrés. Notre équipe dédiée assure un suivi réactif, de la lettre d’intention jusqu’aux formalités post-signature et à l’enregistrement.',
    approcheTextEn:
      'Corporate transactions operate on tight timelines. Our dedicated team ensures responsive execution from letter of intent through closing and post-signing filings.',
  },
  {
    slug: 'immobilier',
    titleFr: 'L’Immobilier',
    titleEn: 'Real Estate',
    shortTitleFr: 'Immobilier',
    shortTitleEn: 'Real Estate',
    eyebrowFr: 'Pôle Droit Immobilier & Actes Authentiques',
    eyebrowEn: 'Real Estate & Deeds Practice',
    subtitleFr:
      'Sécurisation intégrale de vos opérations d’achat, de vente, de promotion et d’investissement foncier.',
    subtitleEn:
      'End-to-end legal security for your residential, commercial, and land transactions.',
    descFr:
      'Aurelex Notaires accompagne ses clients dans la réalisation de l’ensemble de leurs opérations immobilières. Particuliers ou professionnels, nous garantissons pour chaque projet immobilier un conseil adapté et des interlocuteurs disponibles dans le contexte d’un marché où la réactivité est essentielle.',
    descEn:
      'Aurelex Notaires guides clients through all real estate transactions with responsiveness, availability, and tailored counsel for individuals and professionals alike.',
    introFr:
      'De la promesse de vente à la remise des clés, l’acte authentique confère date certaine et sécurité juridique absolue à votre acquisition ou cession. Nos clercs et notaires contrôlent l’origine trentenaire de propriété, l’urbanisme et l’ensemble des diagnostics obligatoires.',
    introEn:
      'From preliminary contract to closing, the authentic deed grants enforceable legal certainty to your transaction. Our team verifies 30-year title history, zoning compliance, and mandatory disclosures.',
    img: '/images/immobilier.avif',
    prestationsFr: [
      'Rédaction et signature de promesses unilatérales et compromis de vente avec conditions suspensives adaptées.',
      'Purge des droits de préemption urbains (DPU) et vérification des origines de propriété sur 30 ans.',
      'Immobilier neuf et VEFA, divisions en copropriété, états descriptifs de division et servitudes.',
      'Immobilier d’investissement, arbitrages patrimoniaux et ventes de locaux commerciaux ou bureaux.',
      'Signature électronique à distance et accompagnement des acquéreurs non-résidents.',
    ],
    prestationsEn: [
      'Drafting and execution of preliminary purchase agreements with tailored conditions precedent.',
      'Clearance of municipal pre-emption rights (DPU) and 30-year title chain verification.',
      'Off-plan developments (VEFA), condominium divisions, and easement structuring.',
      'Investment real estate, portfolio sales, and commercial/office premises transactions.',
      'Secure remote electronic signing and advisory for non-resident buyers.',
    ],
    approcheTitleFr: 'Un interlocuteur unique jusqu’à la signature',
    approcheTitleEn: 'A dedicated contact through closing',
    approcheTextFr:
      'Chaque dossier immobilier est suivi par un binôme notaire–clerc identifié, garantissant des délais maîtrisés, une transparence totale sur les frais d’acte et des échanges fluides avec les agences et établissements bancaires.',
    approcheTextEn:
      'Each real estate file is handled by a dedicated notary-clerk pair ensuring reliable timelines, full fee transparency, and smooth coordination with brokers and lenders.',
  },
  {
    slug: 'famille',
    titleFr: 'La Famille',
    titleEn: 'Family & Succession',
    shortTitleFr: 'Famille',
    shortTitleEn: 'Family & Succession',
    eyebrowFr: 'Pôle Droit de la Famille & Successions',
    eyebrowEn: 'Family Law & Estates Practice',
    subtitleFr:
      'Accompagnement humain, confidentiel et rigoureux à chaque étape charnière de votre vie familiale.',
    subtitleEn:
      'Confidential, human, and rigorous legal support at every milestone of family life.',
    descFr:
      'Officiers ministériels, les notaires d’Aurelex Notaires vous accompagnent dans tous les moments clefs de la vie de votre famille par un conseil juridique et fiscal adapté à chacune de vos situations. Nous vous aiderons à prendre les bonnes décisions et à rendre vos projets plus sûrs.',
    descEn:
      'As public officers, Aurelex Notaires supports your family through key life events with tailored legal and tax advice to ensure informed and secure decisions.',
    introFr:
      'Mariage, PACS, acquisition commune, naissance, séparation ou règlement d’une succession : le droit de la famille exige autant de rigueur technique que de tact humain. Nous vous aidons à anticiper et à protéger vos proches dans la plus stricte confidentialité.',
    introEn:
      'Marriage, civil partnership, joint purchases, separation, or estate settlement: family law requires both technical rigor and human sensitivity. We help you protect your loved ones in strict confidentiality.',
    img: '/images/famille.webp',
    prestationsFr: [
      'Contrats de mariage sur mesure, conventions de PACS et aménagements ou changements de régime matrimonial.',
      'Donations entre époux, donations simples et donations-partages transgénérationnelles.',
      'Règlement complet des successions : acte de notoriété, inventaire notarié, attestation immobilière et déclaration fiscale.',
      'Testaments authentiques, dépôts de testaments olographes et inscription au FCDDV.',
      'Divorces par consentement mutuel (dépôt de convention) et liquidation des régimes matrimoniaux.',
    ],
    prestationsEn: [
      'Tailored marriage contracts, civil partnerships (PACS), and matrimonial regime changes.',
      'Spousal gifts, outright gifts, and multi-generational partition gifts.',
      'Full estate settlements: deed of notoriety, inventory, property transfer certificate, and tax return.',
      'Authentic wills, deposit of holographic wills, and registration with the central registry (FCDDV).',
      'Divorce by mutual consent filing and matrimonial asset liquidation.',
    ],
    approcheTitleFr: 'Discrétion et écoute attentive',
    approcheTitleEn: 'Discretion and attentive listening',
    approcheTextFr:
      'Soumis au secret professionnel le plus strict, nos notaires prennent le temps d’expliquer clairement chaque conséquence civile et fiscale afin que vous puissiez décider sereinement.',
    approcheTextEn:
      'Bound by strict professional secrecy, our notaries explain every civil and tax implication clearly so you can make decisions with confidence.',
  },
  {
    slug: 'financement',
    titleFr: 'Le Financement',
    titleEn: 'Financing & Loans',
    shortTitleFr: 'Financement',
    shortTitleEn: 'Financing & Loans',
    eyebrowFr: 'Pôle Financement & Sûretés',
    eyebrowEn: 'Financing & Security Interests Practice',
    subtitleFr:
      'Assistance aux établissements financiers, investisseurs et entrepreneurs dans leurs financements immobiliers et professionnels.',
    subtitleEn:
      'Advisory for lenders, investors, and entrepreneurs across real estate and corporate financing.',
    descFr:
      'Aurelex Notaires assiste les établissements financiers, investisseurs et entrepreneurs dans leurs projets de financement professionnels et personnels (crédits structurés, crédit-baux, crédits professionnels…).',
    descEn:
      'Aurelex Notaires assists financial institutions, investors, and entrepreneurs with personal and professional financing projects (structured loans, leasing, commercial credit).',
    introFr:
      'La sécurisation juridique des financements repose sur la qualité des actes de prêt et des garanties réelles ou personnelles attachées. Notre étude intervient en lien direct avec les directions juridiques bancaires, courtiers et conseils financiers.',
    introEn:
      'Sound financing depends on carefully drafted loan agreements and enforceable security interests. Our firm works directly with bank legal departments, brokers, and financial advisors.',
    img: '/images/financement.jpg',
    prestationsFr: [
      'Actes authentiques de prêts immobiliers et professionnels assortis de garanties hypothécaires.',
      'Crédits structurés, financements syndiqués et opérations de refinancement d’actifs.',
      'Contrats de crédit-bail immobilier et levées d’option d’acquisition.',
      'Inscription, renouvellement et mainlevée (radiation) d’hypothèques conventionnelles et légales.',
      'Coordination avec les établissements prêteurs et délivrance rapide des copies exécutoires.',
    ],
    prestationsEn: [
      'Authentic real estate and commercial loan deeds backed by mortgage security.',
      'Structured loans, syndicated facilities, and asset refinancing transactions.',
      'Real estate leasing agreements and purchase option exercises.',
      'Registration, renewal, and release of conventional and statutory mortgages.',
      'Direct coordination with lenders and timely issuance of enforceable copies.',
    ],
    approcheTitleFr: 'Fiabilité et respect des échéances bancaires',
    approcheTitleEn: 'Reliability and banking deadline compliance',
    approcheTextFr:
      'Nous maîtrisons les contraintes opérationnelles des déblocages de fonds et des inscriptions au service de la publicité foncière pour sécuriser vos opérations sans retard.',
    approcheTextEn:
      'We master the operational constraints of fund disbursements and land registry filings to keep your financings secure and on schedule.',
  },
];

export function getExpertiseBySlug(slug: string): ExpertiseBranch | undefined {
  return EXPERTISE_BRANCHES.find((branch) => branch.slug === slug);
}
