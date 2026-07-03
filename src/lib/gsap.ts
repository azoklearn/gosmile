import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

if (import.meta.env.DEV) {
  // Debug : accès console en développement
  ;(window as unknown as Record<string, unknown>).gsap = gsap
  ;(window as unknown as Record<string, unknown>).ScrollTrigger = ScrollTrigger
}

/** Media query utilisée pour désactiver les animations lourdes */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const MOTION_REDUCED = '(prefers-reduced-motion: reduce)'

export { gsap, ScrollTrigger }
