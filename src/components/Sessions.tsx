import { useLayoutEffect, useRef } from 'react'
import { gsap, MOTION_OK } from '../lib/gsap'
import { sessions } from '../config/site'
import SectionHeading from './ui/SectionHeading'

/**
 * Parallax multi-couches sur les images de séances :
 * l'image et sa légende défilent à des vitesses différentes.
 */
export default function Sessions() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const mm = gsap.matchMedia()

    mm.add(MOTION_OK, () => {
      section.querySelectorAll<HTMLElement>('.px-figure').forEach((figure, i) => {
        const img = figure.querySelector('.px-img')
        const caption = figure.querySelector('.px-caption')
        const speed = 6 + i * 4

        gsap.fromTo(
          img,
          { yPercent: -speed },
          {
            yPercent: speed,
            ease: 'none',
            scrollTrigger: { trigger: figure, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
        gsap.fromTo(
          caption,
          { y: 40 + i * 15 },
          {
            y: -(40 + i * 15),
            ease: 'none',
            scrollTrigger: { trigger: figure, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} className="overflow-hidden bg-bone py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker={sessions.kicker} title={sessions.title} />

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {sessions.items.map((item, i) => (
            <figure
              key={item.caption}
              className={`px-figure relative ${i === 1 ? 'md:mt-20' : ''} ${i === 2 ? 'md:mt-10' : ''}`}
            >
              <div className="overflow-hidden bg-mist">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="px-img aspect-[3/4] w-full scale-110 object-cover will-change-transform"
                />
              </div>
              <figcaption className="px-caption relative z-10 -mt-8 ml-4 w-fit bg-volt px-5 py-3 shadow-card will-change-transform">
                <span className="block font-display text-lg uppercase tracking-tight text-ink">
                  {item.caption}
                </span>
                <span className="block text-xs font-medium text-ink/70">{item.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
