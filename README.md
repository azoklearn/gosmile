# Go Smile Coaching — Site vitrine

Site vitrine one-page de **Go Smile Coaching** (Jordan, coach sportif à Bordeaux) : running, musculation, nutrition, arrêt du tabac, coaching collectif — avec la préparation Hyrox PRO de Bordeaux comme fil rouge narratif.

## Démarrage

```bash
npm install
npm run dev
```

Build de production : `npm run build` (sortie dans `dist/`), prévisualisation : `npm run preview`.

## Stack

- React 18 + Vite + TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger (hero pinné, scroll horizontal, timeline dessinée, parallax, compteurs)
- Framer Motion (micro-interactions, staggers, menu mobile)
- Lenis (smooth scroll)

## Éditer les contenus

- **Textes, offres, journal, témoignages, contact** : tout est dans [`src/config/site.ts`](src/config/site.ts)
- **Palette de couleurs & typographies** : [`tailwind.config.js`](tailwind.config.js)
- **SEO (title, meta, Open Graph, JSON-LD)** : [`index.html`](index.html)

## Accessibilité & performance

- `prefers-reduced-motion` respecté : les animations lourdes (pin, scrub, marquee, compteurs) sont désactivées
- Le scroll horizontal de la Méthode devient un scroll vertical classique sous 768 px
- Animations GPU uniquement (`transform` / `opacity`), images lazy-loadées
- HTML sémantique, `h1` unique, `alt` sur toutes les images
