import { motion, useReducedMotion } from 'framer-motion'
import { podcast } from '../config/site'
import SectionHeading from './ui/SectionHeading'

const BAR_COUNT = 28

/** Onde audio animée en SVG/CSS */
function Waveform() {
  return (
    <div className="flex h-24 items-end gap-1.5 sm:h-32" aria-hidden="true">
      {Array.from({ length: BAR_COUNT }).map((_, i) => {
        const base = 0.25 + Math.abs(Math.sin(i * 0.55)) * 0.75
        return (
          <span
            key={i}
            className="eq-bar w-1.5 bg-volt sm:w-2"
            style={{
              height: `${base * 100}%`,
              animationDelay: `${(i % 7) * 0.13}s`,
              animationDuration: `${0.9 + (i % 5) * 0.14}s`,
            }}
          />
        )
      })}
    </div>
  )
}

export default function Podcast() {
  const reduced = useReducedMotion()

  return (
    <section id="podcast" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading kicker={podcast.kicker} title={podcast.title} intro={podcast.intro} dark />
            <div className="mt-12">
              <Waveform />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <ul className="divide-y divide-bone/10 border-y border-bone/10">
              {podcast.episodes.map((ep, i) => (
                <motion.li
                  key={ep.number}
                  initial={reduced ? undefined : { opacity: 0, x: 40 }}
                  whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    className="group flex w-full items-center gap-5 py-6 text-left"
                    aria-label={`Écouter l'épisode ${ep.number} : ${ep.title}`}
                  >
                    {/* Bouton play */}
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-bone/20 transition-colors duration-300 group-hover:border-volt group-hover:bg-volt">
                      <svg
                        viewBox="0 0 24 24"
                        className="ml-0.5 h-4 w-4 fill-bone transition-colors duration-300 group-hover:fill-ink"
                        aria-hidden="true"
                      >
                        <path d="M7 4.5v15l13-7.5-13-7.5Z" />
                      </svg>
                    </span>
                    <span className="flex-1">
                      <span className="block text-xs font-bold uppercase tracking-[0.25em] text-volt">
                        {ep.number}
                      </span>
                      <span className="mt-1 block font-medium leading-snug text-bone transition-colors duration-300 group-hover:text-volt">
                        {ep.title}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm text-bone/40">{ep.duration}</span>
                  </button>
                </motion.li>
              ))}
            </ul>

            <button className="mt-10 w-fit bg-volt px-8 py-4 font-bold uppercase tracking-wide text-ink transition-transform duration-200 hover:-translate-y-1">
              {podcast.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
