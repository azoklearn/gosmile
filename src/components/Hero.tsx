import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, MOTION_OK } from '../lib/gsap'
import { hero } from '../config/site'
import { scrollToSection } from '../lib/lenis'

/**
 * Hero pinné : au scroll (scrub), le titre géant se désolidarise
 * lettre par lettre pendant que l'image zoome (1 → 1.15) et s'assombrit.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const mm = gsap.matchMedia()

    mm.add(MOTION_OK, () => {
      const letters = section.querySelectorAll<HTMLElement>('.hero-letter')

      // Entrée : les lettres montent depuis leur masque
      gsap.from(letters, {
        yPercent: 110,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.035,
        delay: 0.15,
      })

      // Scrub : désintégration lettre par lettre + zoom image + assombrissement
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      })

      tl.to(
        letters,
        {
          y: () => gsap.utils.random(-260, -80),
          x: () => gsap.utils.random(-60, 60),
          rotation: () => gsap.utils.random(-14, 14),
          opacity: 0,
          ease: 'power2.in',
          stagger: { each: 0.02, from: 'random' },
        },
        0,
      )
        .to(imageRef.current, { scale: 1.15, ease: 'none' }, 0)
        .to(overlayRef.current, { opacity: 0.85, ease: 'none' }, 0)
        .to(contentRef.current, { opacity: 0, y: -40, ease: 'power1.in' }, 0)
    })

    return () => mm.revert()
  }, [])

  // Chaque mot est insécable pour éviter les coupures en plein mot
  const letterize = (word: string) => (
    <span className="inline-block whitespace-nowrap">
      {word.split('').map((char, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <span className="hero-letter inline-block will-change-transform">{char}</span>
        </span>
      ))}
    </span>
  )

  return (
    <section ref={sectionRef} id="top" className="relative h-svh overflow-hidden bg-ink">
      {/* Image de fond */}
      <img
        ref={imageRef}
        src={hero.image}
        alt={hero.imageAlt}
        className="absolute inset-0 h-full w-full scale-100 object-cover will-change-transform"
      />
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="absolute inset-0 bg-ink opacity-60"
      />
      {/* Vignette bas pour la lisibilité */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent"
      />

      <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-16 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-7xl">
          {/* Badge preuve sociale */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6, ease: 'easeOut' }}
            className="mb-6 inline-flex items-center gap-2.5 border border-bone/25 bg-ink/40 px-4 py-2 backdrop-blur-sm"
          >
            <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-volt" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-bone sm:text-sm">
              {hero.badge}
            </span>
          </motion.div>

          {/* Titre géant animé, lettre par lettre */}
          <h1 className="font-display uppercase leading-[0.9] tracking-tight text-bone">
            <span className="sr-only">{hero.titleA11y}</span>
            <span aria-hidden="true" className="block text-[13vw] sm:text-[11vw] lg:text-[9.5vw]">
              {letterize(hero.titleLines[0])}{' '}
              <span className="text-volt">{letterize(hero.titleLines[1])}</span>
            </span>
            <span
              aria-hidden="true"
              className="block text-[13vw] text-bone/95 sm:text-[11vw] lg:text-[9.5vw]"
            >
              {letterize(hero.titleLines[2])}
            </span>
          </h1>

          <div ref={contentRef} className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.6, ease: 'easeOut' }}
              className="max-w-xl text-base leading-relaxed text-bone/80 sm:text-lg"
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6, ease: 'easeOut' }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => scrollToSection('#contact')}
                className="group relative overflow-hidden bg-volt px-8 py-4 font-bold uppercase tracking-wide text-ink transition-transform duration-200 hover:-translate-y-1"
              >
                {hero.cta}
              </button>
              <button
                onClick={() => scrollToSection('#methode')}
                className="border border-bone/40 px-8 py-4 font-bold uppercase tracking-wide text-bone transition-colors duration-200 hover:border-volt hover:text-volt"
              >
                {hero.ctaSecondary}
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Indicateur scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-bone/50">Scroll</span>
        <span className="block h-8 w-px bg-gradient-to-b from-volt to-transparent" />
      </motion.div>
    </section>
  )
}
