/**
 * ---------------------------------------------------------------
 * GO SMILE COACHING — Fichier de configuration des contenus
 * Tout le texte du site s'édite ici.
 * (La palette de couleurs est définie dans tailwind.config.js)
 * ---------------------------------------------------------------
 */

export const site = {
  name: 'GO SMILE COACHING',
  coach: 'Jordan',
  city: 'Bordeaux',
  email: 'contact@gosmilecoaching.fr',
  instagram: 'https://www.instagram.com/gosmile.coaching',
  instagramHandle: '@gosmile.coaching',
  /** Semaine actuelle de la prépa Hyrox (sur 19) */
  currentWeek: 8,
  totalWeeks: 19,
}

export const nav = [
  { label: 'La méthode', href: '#methode' },
  { label: 'Le coach', href: '#coach' },
  { label: 'Les offres', href: '#offres' },
  { label: 'Le journal', href: '#journal' },
  { label: 'Podcast', href: '#podcast' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  badge: `En prépa Hyrox PRO Bordeaux — Semaine ${site.currentWeek}/${site.totalWeeks}`,
  titleLines: ['COACH', 'SPORTIF', 'BORDEAUX'],
  /** Texte accessible du h1 (les lettres animées sont décoratives) */
  titleA11y: 'Coach sportif à Bordeaux',
  subtitle:
    'Force, cardio, nutrition et mental. Un coaching méthodique pour tous les objectifs — de la remise en forme à la compétition.',
  cta: 'Commencer mon coaching',
  ctaSecondary: 'Découvrir la méthode',
  image:
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80',
  imageAlt: "Athlète à l'entraînement en salle de sport, préparation Hyrox",
}

export const method = {
  kicker: 'La méthode',
  title: 'LA FORCE D’ABORD. LE CARDIO ENSUITE. LA TÊTE TOUJOURS.',
  intro:
    'Une méthode valable pour tous les objectifs, illustrée par ma propre préparation à l’Hyrox PRO de Bordeaux. Ce que je te demande, je me l’applique d’abord.',
  panels: [
    {
      index: '01',
      watermark: 'FORCE',
      title: 'LA FORCE D’ABORD',
      text: 'Une vraie base de force change tout : posture, performance, prévention des blessures. En Hyrox comme en remise en forme.',
    },
    {
      index: '02',
      watermark: 'MOTEUR',
      title: 'LE CARDIO CONSTRUIT',
      text: 'Zone 2, allures calibrées. On construit le moteur progressivement, sans se cramer.',
    },
    {
      index: '03',
      watermark: 'MÉTHODE',
      title: 'LA MÉTHODE, PAS LE HASARD',
      text: 'Tests, charges en pourcentage, périodisation en blocs. Chaque séance a une raison d’exister.',
    },
    {
      index: '04',
      watermark: 'TÊTE',
      title: 'L’INTELLIGENCE SPORTIVE',
      text: 'Savoir quand ne pas forcer fait partie de la performance. Gestion des douleurs et récupération intégrées au programme.',
    },
  ],
}

export const about = {
  kicker: 'Le coach',
  title: 'MOI, C’EST JORDAN.',
  photo: '/jordan.jpg',
  photoAlt: 'Jordan, coach sportif Go Smile Coaching à Bordeaux',
  paragraphs: [
    'Coach sportif diplômé à Bordeaux, et avant tout mon premier client : reprise du sport, arrêt du tabac, premières courses. Je sais exactement ce que ça coûte de commencer — et ce que ça rapporte de tenir.',
    'Aujourd’hui, je prépare l’Hyrox PRO de Bordeaux en m’appliquant la méthode que je te propose : de la force, du cardio construit, et beaucoup d’écoute. Pas de recette magique, pas de séance au hasard.',
    'Go Smile, c’est ça : de l’exigence dans le plan, du sourire dans la séance. On bosse dur, mais on y retourne avec plaisir.',
  ],
  facts: ['Diplômé BPJEPS', 'En prépa Hyrox PRO', 'Bordeaux & à distance'],
  cta: 'On en parle ?',
}

export const offers = {
  kicker: 'Les offres',
  title: 'UN OBJECTIF. UN PLAN.',
  intro:
    'Six accompagnements, une seule exigence : la méthode. Coaching individuel ou collectif, à Bordeaux et à distance.',
  items: [
    {
      icon: 'hyrox',
      title: 'Prépa Hyrox',
      text: 'Du premier sled push à la ligne d’arrivée. Un plan périodisé, testé sur moi-même.',
    },
    {
      icon: 'running',
      title: 'Running',
      text: '5 km, semi ou marathon. Des allures calibrées et une progression sans blessure.',
    },
    {
      icon: 'strength',
      title: 'Musculation',
      text: 'Technique, force, hypertrophie. Des bases solides qui changent tout le reste.',
    },
    {
      icon: 'nutrition',
      title: 'Nutrition',
      text: 'Pas de régime miracle. Des habitudes simples, alignées sur ton entraînement.',
    },
    {
      icon: 'nosmoke',
      title: 'Arrêt du tabac',
      text: 'Remplacer la cigarette par le mouvement. Un accompagnement pas à pas.',
    },
    {
      icon: 'group',
      title: 'Coaching collectif',
      text: 'L’énergie du groupe, l’exigence du détail. Small group à Bordeaux.',
    },
  ],
  linkLabel: 'En savoir plus',
}

export const sessions = {
  kicker: 'Sur le terrain',
  title: 'CHAQUE SÉANCE A UNE RAISON D’EXISTER.',
  items: [
    {
      image:
        'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=900&q=80',
      alt: 'Barre chargée pour une séance de force, sled push',
      caption: 'SLED PUSH',
      detail: '152,5 kg — la référence PRO',
    },
    {
      image:
        'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=900&q=80',
      alt: 'Athlète en plein effort cardio, ski erg',
      caption: 'SKI ERG',
      detail: 'Le moteur se construit en zone 2',
    },
    {
      image:
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
      alt: 'Entraînement fonctionnel intensif, rameur',
      caption: 'RAMEUR',
      detail: 'Le rythme avant la puissance',
    },
  ],
}

export const journal = {
  kicker: 'Le journal de prépa',
  title: '19 SEMAINES VERS L’HYROX PRO.',
  intro:
    'Le récit de ma préparation, semaine par semaine. Pas de storytelling : des blocs, des charges, des choix. La preuve que la méthode tient.',
  entries: [
    {
      week: 'S1',
      block: 'Bloc 1 — Fondations',
      title: 'Tests & étalonnage',
      text: '1RM squat à 110 kg, deadlift à 120 kg. On ne devine pas les charges : on les mesure. Toute la prépa se calcule à partir de là.',
    },
    {
      week: 'S2',
      block: 'Bloc 1 — Fondations',
      title: 'Volume force',
      text: 'Quatre séances : squat, tirage, poussée, portés. Les pourcentages montent, la technique reste non négociable.',
    },
    {
      week: 'S4',
      block: 'Bloc 1 — Fondations',
      title: 'Douleur au talon',
      text: 'Signal détecté à l’échauffement. Runs remplacés par du vélo, charge ajustée. L’écoute du corps en pratique, pas en théorie.',
    },
    {
      week: 'S8',
      block: 'Bloc 2 — Le moteur',
      title: 'Construire le cardio',
      text: 'Zone 2 en volume, ski erg et rameur en intervalles. Le moteur se construit, il ne s’improvise pas.',
    },
    {
      week: 'S13',
      block: 'Bloc 3 — Spécifique',
      title: 'Assemblage Hyrox',
      text: 'Sled push à 152,5 kg, farmer carry 2 × 32 kg, wall balls sous fatigue. On assemble les pièces, une par une.',
    },
  ],
  cta: 'Suivre la prépa sur Instagram',
}

export const podcast = {
  kicker: 'Le podcast',
  title: 'LE PODCAST',
  intro:
    'Force, cardio, nutrition, mental : ce que j’apprends sur le terrain, sans filtre. Nouveaux épisodes pendant toute la prépa.',
  episodes: [
    {
      number: 'EP 01',
      title: 'Pourquoi la force change tout (même pour courir)',
      duration: '34 min',
    },
    {
      number: 'EP 02',
      title: 'Zone 2 : l’allure que tout le monde déteste, qui fait tout',
      duration: '28 min',
    },
    {
      number: 'EP 03',
      title: 'Arrêter de fumer par le sport : ce qui marche vraiment',
      duration: '41 min',
    },
  ],
  cta: 'Écouter',
}

export const testimonials = {
  kicker: 'Ils en parlent mieux que moi',
  title: 'DES RÉSULTATS, PAS DES PROMESSES.',
  items: [
    {
      name: 'Camille R.',
      context: 'Remise en forme — Bordeaux',
      text: 'Huit mois avec Jordan : moins 12 kg, un dos qui ne me fait plus mal et l’envie d’y retourner chaque semaine. La méthode est carrée, jamais rigide.',
    },
    {
      name: 'Thomas L.',
      context: 'Semi-marathon de Bordeaux',
      text: 'Je stagnais à 1 h 55 depuis deux ans. Allures calibrées, renfo intelligent : 1 h 43 au semi, sans une seule blessure sur toute la prépa.',
    },
    {
      name: 'Sofia M.',
      context: 'Arrêt du tabac',
      text: 'Quinze ans de cigarette. Jordan a remplacé mes pauses clope par des rituels d’entraînement. Onze mois sans fumer et un premier 10 km bouclé.',
    },
  ],
}

export const contact = {
  kicker: 'Contact',
  title: 'PRÊT À PASSER EN MODE COMPÉTITION ?',
  intro:
    'Un appel découverte de 20 minutes, gratuit et sans engagement. On parle de ton objectif, je te dis honnêtement comment je peux t’aider.',
  objectives: [
    'Prépa Hyrox',
    'Running',
    'Musculation',
    'Nutrition',
    'Arrêt du tabac',
    'Coaching collectif',
  ],
  cta: 'Réserver mon appel découverte',
  success: {
    title: 'Message envoyé.',
    text: 'Je te réponds sous 24 h pour caler ton appel découverte. En attendant, la prépa continue sur Instagram.',
  },
}

export const marqueeItems = [
  '#HYROX',
  'SLED PUSH',
  'FARMER CARRY',
  'SKI ERG',
  'WALL BALLS',
  'BURPEE BROAD JUMP',
  'ROW',
  'RUN',
  'SANDBAG LUNGES',
]

export const footer = {
  hashtags: ['#hyrox', '#hyroxbordeaux', '#coachsportif', '#running', '#bordeaux'],
  legal: 'Mentions légales',
  credit: 'Site réalisé par NoanWeb',
}
