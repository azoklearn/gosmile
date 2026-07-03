import { motion, useReducedMotion } from 'framer-motion'
import { testimonials } from '../config/site'
import SectionHeading from './ui/SectionHeading'

function Stars() {
  return (
    <div className="flex gap-1" role="img" aria-label="Note : 5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-5 w-5 fill-volt" aria-hidden="true">
          <path d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.5 5.8 21l1.6-7L2 9.3l7.1-.7L12 2Z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const reduced = useReducedMotion()

  return (
    <section id="temoignages" className="bg-bone py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker={testimonials.kicker} title={testimonials.title} />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.items.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={reduced ? undefined : { opacity: 0, y: 40 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-between border border-line bg-mist p-8 shadow-card"
            >
              <div>
                <Stars />
                <blockquote className="mt-6 leading-relaxed text-ink">« {t.text} »</blockquote>
              </div>
              <figcaption className="mt-8 border-t border-line pt-5">
                <span className="block font-display text-base uppercase tracking-tight text-ink">
                  {t.name}
                </span>
                <span className="mt-1 block text-sm text-steel">{t.context}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
