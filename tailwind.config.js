/**
 * Palette Go Smile Coaching — source de vérité des couleurs.
 * Les contenus textes sont dans src/config/site.ts
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#FAFAF7', // fond principal
        mist: '#F0F0EB', // sections alternées, fonds de cards
        volt: '#FFED00', // jaune Hyrox — accent principal
        ink: '#141414', // noir doux — titres, hero, podcast
        steel: '#6B6B6B', // texte secondaire
        line: '#E4E4DC', // bordures et ombres légères
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,20,20,0.04), 0 8px 24px rgba(20,20,20,0.06)',
        'card-hover': '0 2px 4px rgba(20,20,20,0.06), 0 16px 40px rgba(20,20,20,0.10)',
      },
    },
  },
  plugins: [],
}
