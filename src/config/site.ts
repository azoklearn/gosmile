/**
 * ---------------------------------------------------------------
 * GO SMILE COACHING : fichier de configuration des contenus
 * Tout le texte du site s'édite ici.
 * (La palette de couleurs est définie dans tailwind.config.js)
 * ---------------------------------------------------------------
 */

export const site = {
  name: 'GO SMILE COACHING',
  coach: 'Jordan',
  city: 'Bordeaux',
  email: 'contact@gosmilecoaching.fr',
  instagram: 'https://www.instagram.com/go_smile_coaching/',
  instagramHandle: '@go_smile_coaching',
}

export const nav = [
  { label: 'Le coach', href: '#coach' },
  { label: 'Les offres', href: '#offres' },
  { label: 'Témoignages', href: '#temoignages' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  titleLines: ['COACH', 'SPORTIF', 'BORDEAUX'],
  /** Texte accessible du h1 (les lettres animées sont décoratives) */
  titleA11y: 'Coach sportif à Bordeaux',
  subtitle:
    'Force, cardio, nutrition et mental. Un coaching méthodique pour tous les objectifs, de la perte de poids à la remise en forme.',
  cta: 'Commencer mon coaching',
  ctaSecondary: 'Découvrir Jordan',
  image:
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80',
  imageAlt: "Athlète à l'entraînement dans une salle de sport lumineuse",
}

export const about = {
  kicker: 'Le coach',
  title: 'MOI, C’EST JORDAN.',
  photo: '/jordan.jpg',
  photoAlt: 'Jordan, coach sportif Go Smile Coaching à Bordeaux',
  paragraphs: [
    'Coach sportif diplômé à Bordeaux, et avant tout mon premier client : reprise du sport, arrêt du tabac, premières courses. Je sais exactement ce que ça coûte de commencer, et ce que ça rapporte de tenir.',
    'Ma méthode : de la force, du cardio construit progressivement, et beaucoup d’écoute du corps. Pas de recette magique, pas de séance au hasard.',
    'Go Smile, c’est ça : de l’exigence dans le plan, du sourire dans la séance. On bosse dur, mais on y retourne avec plaisir.',
  ],
  facts: ['Diplômé BPJEPS', 'Coaching sur-mesure', 'Bordeaux & à distance'],
  cta: 'On en parle ?',
}

export const offers = {
  kicker: 'Les offres',
  title: 'UN OBJECTIF. UN PLAN.',
  intro:
    'Six accompagnements, une seule exigence : la méthode. Coaching individuel ou collectif, à Bordeaux et à distance.',
  items: [
    {
      icon: 'weightloss',
      title: 'Perte de poids',
      text: 'Un plan progressif et durable. Entraînement et alimentation alignés, sans privation brutale.',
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

export const testimonials = {
  kicker: 'Ils en parlent mieux que moi',
  title: 'DES RÉSULTATS, PAS DES PROMESSES.',
  items: [
    {
      name: 'Camille R.',
      context: 'Perte de poids, Bordeaux',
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
  title: 'PRÊT À PASSER À L’ACTION ?',
  intro:
    'Un appel découverte de 20 minutes, gratuit et sans engagement. On parle de ton objectif, je te dis honnêtement comment je peux t’aider.',
  objectives: [
    'Perte de poids',
    'Running',
    'Musculation',
    'Nutrition',
    'Arrêt du tabac',
    'Coaching collectif',
  ],
  cta: 'Réserver mon appel découverte',
  success: {
    title: 'Message envoyé.',
    text: 'Je te réponds sous 24 h pour caler ton appel découverte.',
  },
}

export const footer = {
  hashtags: ['#coachsportif', '#bordeaux', '#pertedepoids', '#running', '#remiseenforme'],
  legal: 'Mentions légales',
  credit: 'Site réalisé par NoanWeb',
}
