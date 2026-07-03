import { useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap, MOTION_OK } from '../lib/gsap'
import { about, site } from '../config/site'
import SectionHeading from './ui/SectionHeading'
import RevealText from './ui/RevealText'
import { scrollToSection } from '../lib/lenis'

/** Section « Le coach » : portrait de Jordan + parcours, cadre jaune décalé et parallax léger */
export default function About() {
  const figureRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const figure = figureRef.current
    if (!figure) return
    const mm = gsap.matchMedia()

    mm.add(MOTION_OK, () => {
      const img = figure.querySelector('.about-img')
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: figure, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section id="coach" className="overflow-hidden bg-bone py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Portrait */}
          <motion.div
            ref={figureRef}
            initial={reduced ? undefined : { opacity: 0, y: 50 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            {/* Cadre jaune décalé */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 h-full w-full border-4 border-volt sm:-bottom-6 sm:-left-6"
            />
            <div className="relative overflow-hidden bg-mist shadow-card">
              <img
                src={about.photo}
                alt={about.photoAlt}
                loading="lazy"
                className="about-img aspect-square w-full scale-110 object-cover will-change-transform"
              />
            </div>
            {/* Badge semaine de prépa */}
            <div className="absolute -right-3 top-6 bg-ink px-4 py-3 shadow-card sm:-right-5">
              <span className="block font-display text-2xl leading-none text-volt">
                S{site.currentWeek}
              </span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-bone/70">
                / {site.totalWeeks} — Hyrox PRO
              </span>
            </div>
          </motion.div>

          {/* Texte */}
          <div>
            <SectionHeading kicker={about.kicker} title={about.title} />
            <div className="mt-8 space-y-5">
              {about.paragraphs.map((p, i) => (
                <RevealText key={i} text={p} className="leading-relaxed text-steel" />
              ))}
            </div>

            <ul className="mt-8 flex flex-wrap gap-3">
              {about.facts.map((fact) => (
                <li
                  key={fact}
                  className="border border-line bg-mist px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-ink"
                >
                  {fact}
                </li>
              ))}
            </ul>

            <button
              onClick={() => scrollToSection('#contact')}
              className="mt-10 bg-volt px-8 py-4 font-bold uppercase tracking-wide text-ink transition-transform duration-200 hover:-translate-y-1"
            >
              {about.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
