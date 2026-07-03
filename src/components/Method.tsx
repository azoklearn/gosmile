import { useLayoutEffect, useRef } from 'react'
import { gsap, MOTION_OK } from '../lib/gsap'
import { method } from '../config/site'
import SectionHeading from './ui/SectionHeading'

/**
 * Section Méthode : 4 panneaux en scroll horizontal pinné (desktop).
 * En dessous de 768 px ou en reduced-motion : scroll vertical classique.
 */
export default function Method() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return
    const mm = gsap.matchMedia()

    // Desktop : scroll horizontal pinné
    mm.add(`(min-width: 768px) and ${MOTION_OK}`, () => {
      const getAmount = () => track.scrollWidth - window.innerWidth

      gsap.to(track, {
        x: () => -getAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => '+=' + getAmount(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      // Les watermarks glissent un peu plus vite (profondeur)
      track.querySelectorAll<HTMLElement>('.panel-watermark').forEach((wm) => {
        gsap.to(wm, {
          xPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => '+=' + getAmount(),
            scrub: 1,
          },
        })
      })
    })

    // Mobile / reduced-motion : simple apparition verticale
    mm.add(`(max-width: 767px) and ${MOTION_OK}`, () => {
      track.querySelectorAll<HTMLElement>('.method-panel').forEach((panel) => {
        gsap.from(panel, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: panel, start: 'top 85%', once: true },
        })
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <div id="methode">
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-24 sm:px-8 sm:pt-32">
        <SectionHeading kicker={method.kicker} title={method.title} intro={method.intro} />
      </div>

      <section ref={sectionRef} className="overflow-hidden bg-mist" aria-label="Les quatre piliers de la méthode">
        <div
          ref={trackRef}
          className="flex flex-col will-change-transform md:h-screen md:w-max md:flex-row"
        >
          {method.panels.map((panel, i) => (
            <article
              key={panel.index}
              className={`method-panel relative flex min-h-[70vh] w-full flex-col justify-center overflow-hidden border-b border-line px-6 py-20 md:h-screen md:min-h-0 md:w-screen md:border-b-0 md:border-r md:px-20 ${
                i % 2 === 1 ? 'bg-bone' : 'bg-mist'
              }`}
            >
              {/* Watermark géant en fond */}
              <span
                aria-hidden="true"
                className="panel-watermark pointer-events-none absolute -bottom-6 left-0 select-none whitespace-nowrap font-display text-[38vw] uppercase leading-none text-outline md:text-[24vw]"
              >
                {panel.watermark}
              </span>

              <div className="relative mx-auto w-full max-w-3xl">
                <span className="font-display text-6xl leading-none text-volt md:text-8xl">
                  {panel.index}
                </span>
                <h3 className="mt-6 font-display text-3xl uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl md:text-6xl">
                  {panel.title}
                </h3>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel md:text-xl">
                  {panel.text}
                </p>
                <span className="mt-8 block h-1 w-16 bg-volt" aria-hidden="true" />
              </div>

              {/* Progression 01/04 */}
              <span
                className="absolute bottom-8 right-8 hidden text-sm font-medium tracking-[0.2em] text-steel md:block"
                aria-hidden="true"
              >
                {panel.index} / 04
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
