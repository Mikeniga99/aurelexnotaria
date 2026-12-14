export interface NotairesNewsItem {
  title: string;
  date: string;
  excerpt: string;
  url: string;
}

export const NOTAIRES_FRANCE_NEWS: NotairesNewsItem[] = [
  {
    title: 'Les 2 jours de la Famille avec les Notaires de France',
    date: '10 novembre 2026',
    excerpt:
      'Les Notaires de France vous donnent rendez-vous les 9 et 10 décembre 2026 pour les « 2 Jours de la Famille ».',
    url: 'https://www.notaires.fr/fr/2_jours_de_la_famille',
  },
  {
    title: 'Note de conjoncture immobilière sur le 2è trimestre 2026',
    date: '22 octobre 2026',
    excerpt:
      'Le volume de transactions de logements anciens enregistré au cours des douze derniers mois à fin août 2026 atteint 951 000 ventes en France, en progression de 3,6 % sur un an.',
    url: 'https://www.notaires.fr/fr/actualites/note-de-conjoncture-immobiliere-sur-le-2e-trimestre-2026',
  },
  {
    title: 'Concours des lycées agricoles 2026-2027',
    date: '12 octobre 2026',
    excerpt:
      'Le Conseil supérieur du notariat invite, comme chaque année, tous les établissements d’enseignement agricole à participer au concours des lycées agricoles, en partenariat avec le ministère de l’Agriculture et de la Souveraineté alimentaire.',
    url: 'https://www.notaires.fr/fr/actualites/concours-des-lycees-agricoles',
  },
  {
    title: 'La fusion des taxes sur les logements vacants à compter de 2027',
    date: '25 septembre 2026',
    excerpt:
      'Actuellement, il existe deux taxes distinctes concernant les logements vacants, qui s’appliquent en fonction du lieu de situation du bien concerné.',
    url: 'https://www.notaires.fr/fr/actualites/la-fusion-des-taxes-sur-les-logements-vacants-compter-de-2027',
  },
  {
    title: 'Semaine de la médiation du 10 au 18 octobre',
    date: '15 septembre 2026',
    excerpt:
      'Du 10 au 18 octobre, les médiateurs du notariat participent à la 8e semaine de la médiation.',
    url: 'https://www.notaires.fr/fr/actualites/semaine-de-la-mediation',
  },
  {
    title:
      'Baux commerciaux : les nouveautés de la loi n° 2026-403 du 26 mai 2026 de simplification de la vie économique (SVE)',
    date: '17 août 2026',
    excerpt:
      'La loi n°2026-403 de simplification de la vie économique est entrée en vigueur le 28 mai 2026. Cette loi prévoit des dispositions intéressant divers domaines : création d’un conseil de la simplification des entreprises, allégement des contraintes administratives pour les entreprises, projets industriels et data centers...',
    url: 'https://www.notaires.fr/fr/actualites/baux-commerciaux-les-nouveautes-de-la-loi-ndeg-2026-403-du-26-mai-2026-de-simplification-de-la-vie-economique-sve',
  },
  {
    title:
      'Cession de parts de sociétés à prépondérance immobilière : ce qui change depuis le 27 juin 2026',
    date: '10 août 2026',
    excerpt:
      'Depuis le 27 juin 2026, les cessions de parts de sociétés à prépondérance immobilière sont soumises à un formalisme renforcé pour lutter contre la fraude, le blanchiment et le financement du terrorisme.',
    url: 'https://www.notaires.fr/fr/actualites/cession-de-parts-de-societes-preponderance-immobiliere-ce-qui-change-depuis-le-27-juin-2026',
  },
  {
    title: 'Note de conjoncture immobilière sur le 1er trimestre 2026',
    date: '25 juillet 2026',
    excerpt:
      'Le volume de transactions de logements anciens enregistré au cours des douze derniers mois à fin mai atteint 949 000 ventes en France, en progression de 5,7 % sur un an.',
    url: 'https://www.notaires.fr/fr/actualites/note-de-conjoncture-immobiliere-sur-le-1er-trimestre-2026',
  },
  {
    title:
      'Succession : le Conseil Constitutionnel censure en partie la loi encadrant les frais bancaires',
    date: '29 juin 2026',
    excerpt:
      'Saisi d’une question prioritaire de constitutionnalité (QPC) déposée par un groupement bancaire, le Conseil constitutionnel vient d’invalider certaines dispositions de la loi 2025-415 du 13 mai 2025 visant à encadrer les frais bancaires sur succession.',
    url: 'https://www.notaires.fr/fr/actualites/succession-le-conseil-constitutionnel-censure-en-partie-la-loi-encadrant-les-frais-bancaires',
  },
  {
    title: "Union : petit ou grand, l'amour mérite de grands actes.",
    date: '26 juin 2026',
    excerpt:
      'La saison des unions débute et jusque fin juillet, sur les réseaux sociaux, les Notaires de France vont vous parler d’amour....',
    url: 'https://www.notaires.fr/fr/actualites/les-grandes-histoires-meritent-detre-protegees',
  },
];

export const FALLBACK_ARTICLES = [
  {
    slug: 'reforme-loi-finances-donation-partage',
    category: 'Fiscalité & Famille',
    title: "Loi de finances : les atouts de l'anticipation par la donation-partage",
    excerpt:
      "La donation-partage permet de figer la valeur des biens transmis et d'éviter les conflits liquidatifs entre héritiers tout en mobilisant les abattements renouvelables tous les 15 ans.",
    content:
      "La donation-partage constitue l'un des instruments les plus sécurisants du droit civil français pour organiser la transmission de son patrimoine de son vivant.\n\nContrairement à une donation simple, dont la valeur est réévaluée au jour du décès lors du règlement de la succession, la donation-partage fige la valeur des biens au jour de l'acte dès lors que tous les enfants y concourent.\n\nSur le plan fiscal, elle permet d'utiliser l'abattement légal de 100 000 € par parent et par enfant, renouvelable tous les 15 ans, tout en préservant l'équilibre familial.",
    date: '14 novembre 2026',
    readTime: '6',
    img: '/images/domaine_famille.jpg',
  },
  {
    slug: 'securiser-acquisition-immobiliere-vefa',
    category: 'Droit Immobilier',
    title: "Acheter sur plan (VEFA) : les garanties légales de l'acte notarié",
    excerpt:
      "De la garantie financière d'achèvement à la garantie décennale, comment l'acte authentique encadre les appels de fonds et protège l'acquéreur.",
    content:
      "La vente en l'état futur d'achèvement (VEFA) obéit à un cadre juridique protecteur contrôlé par le notaire avant la signature de l'acte authentique.\n\nL'office vérifie l'existence de la garantie financière d'achèvement (GFA), la conformité du calendrier d'appels de fonds aux plafonds légaux, ainsi que les assurances construction obligatoires (dommages-ouvrage et décennale).",
    date: '02 novembre 2026',
    readTime: '5',
    img: '/images/domaine_immobilier.jpg',
  },
  {
    slug: 'pacte-dutreil-transmission-entreprise',
    category: 'Droit des Affaires',
    title: "Pacte Dutreil : transmettre votre entreprise avec 75 % d'abattement fiscal",
    excerpt:
      "Analyse pratique des engagements collectif et individuel de conservation pour préserver l'intégrité d'une entreprise familiale.",
    content:
      "Le dispositif Dutreil (article 787 B du CGI) permet d'exonérer de droits de mutation à titre gratuit, à concurrence de 75 % de leur valeur, les transmissions de titres de sociétés exerçant une activité opérationnelle.\n\nLe respect rigoureux des durées d'engagement collectif (2 ans) puis individuel (4 ans), ainsi que l'exercice d'une fonction de direction, conditionnent la pérennité de l'avantage fiscal.",
    date: '24 octobre 2026',
    readTime: '8',
    img: '/images/domaine_entreprise.jpg',
  },
  {
    slug: 'mandat-protection-future',
    category: 'Droit Civil & Personnes',
    title: 'Le mandat de protection future notarié : anticiper sans tutelle judiciaire',
    excerpt:
      "Cet acte authentique permet d'organiser à l'avance sa protection personnelle et la gestion de son patrimoine.",
    content:
      "Établi par acte authentique devant notaire, le mandat de protection future confère au mandataire des pouvoirs étendus, incluant la gestion patrimoniale et le contrôle annuel des comptes par l'office notarial, tout en évitant le recours à une mesure judiciaire lourde.",
    date: '10 octobre 2026',
    readTime: '4',
    img: '/images/domaine_international.jpg',
  },
];
