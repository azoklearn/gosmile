import { useLayoutEffect, useRef } from 'react'
import { gsap, MOTION_OK } from '../lib/gsap'
import { journal, site } from '../config/site'
import SectionHeading from './ui/SectionHeading'

/**
 * Timeline verticale : la ligne jaune se dessine au scroll
 * (stroke-dashoffset scrubé), les jalons apparaissent en stagger.
 */
export default function Journal() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<SVGPathElement>(null)
  const listRef = useRef<HTMLOListElement>(null)

  useLayoutEffect(() => {
    const list = listRef.current
    const line = lineRef.current
    if (!list || !line) return
    const mm = gsap.matchMedia()

    mm.add(MOTION_OK, () => {
      // La ligne se dessine pendant la traversée de la section
      gsap.fromTo(
        line,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: list,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: true,
          },
        },
      )

      // Jalons : apparition un par un
      list.querySelectorAll<HTMLElement>('.jr-item').forEach((item, i) => {
        gsap.from(item, {
          y: 44,
          opacity: 0,
          duration: 0.7,
          delay: (i % 2) * 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 85%', once: true },
        })
        const dot = item.querySelector('.jr-dot')
        if (dot) {
          gsap.from(dot, {
            scale: 0,
            duration: 0.5,
            ease: 'back.out(2.5)',
            scrollTrigger: { trigger: item, start: 'top 85%', once: true },
          })
        }
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} id="journal" className="bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker={journal.kicker} title={journal.title} intro={journal.intro} />

        <div className="relative mt-20">
          {/* Ligne verticale animée */}
          <svg
            className="absolute left-[7px] top-0 h-full w-0.5 sm:left-[119px]"
            viewBox="0 0 2 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M1 0 V100" stroke="#E4E4DC" strokeWidth="2" />
            <path
              ref={lineRef}
              d="M1 0 V100"
              stroke="#FFED00"
              strokeWidth="2"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
          </svg>

          <ol ref={listRef} className="space-y-14 sm:space-y-16">
            {journal.entries.map((entry) => (
              <li key={entry.week} className="jr-item relative flex gap-6 pl-8 sm:gap-10 sm:pl-0">
                {/* Semaine (desktop, à gauche de la ligne) */}
                <div className="hidden w-24 shrink-0 text-right sm:block">
                  <span className="font-display text-3xl uppercase leading-none text-ink">
                    {entry.week}
                  </span>
                </div>

                {/* Point sur la ligne */}
                <span
                  aria-hidden="true"
                  className="jr-dot absolute left-0 top-1.5 h-4 w-4 rounded-full border-[3px] border-volt bg-ink sm:left-[112px]"
                />

                <article className="sm:pl-8">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-steel">
                    <span className="mr-3 inline-block bg-ink px-2 py-0.5 font-display text-sm normal-case tracking-tight text-volt sm:hidden">
                      {entry.week}
                    </span>
                    {entry.block}
                  </p>
                  <h3 className="mt-2 font-display text-2xl uppercase tracking-tight text-ink sm:text-3xl">
                    {entry.title}
                  </h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-steel">{entry.text}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-20 sm:pl-[152px]">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-ink px-8 py-4 font-bold uppercase tracking-wide text-bone transition-colors duration-200 hover:bg-volt hover:text-ink"
          >
            {journal.cta}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
