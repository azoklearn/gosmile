import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { offers } from '../config/site'
import SectionHeading from './ui/SectionHeading'
import Icon from './ui/Icon'
import { scrollToSection } from '../lib/lenis'

type OfferItem = (typeof offers.items)[number]

/** Card avec tilt léger au hover + bordure jaune qui se dessine (SVG) */
function OfferCard({ item, index }: { item: OfferItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const handleMove = (e: React.MouseEvent) => {
    const card = cardRef.current
    if (!card || reduced) return
    const rect = card.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `perspective(800px) rotateY(${px * 6}deg) rotateX(${py * -6}deg) translateY(-4px)`
  }

  const handleLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) translateY(0)'
  }

  return (
    <motion.article
      initial={reduced ? undefined : { opacity: 0, y: 40 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="group relative h-full bg-bone p-8 shadow-card transition-[transform,box-shadow] duration-300 ease-out hover:shadow-card-hover"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Bordure jaune animée au hover */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="1"
            y="1"
            style={{ width: 'calc(100% - 2px)', height: 'calc(100% - 2px)' }}
            stroke="#FFED00"
            strokeWidth="2"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
            className="transition-[stroke-dashoffset] duration-700 ease-out group-hover:[stroke-dashoffset:0]"
          />
        </svg>

        <div className="flex h-14 w-14 items-center justify-center bg-mist text-ink transition-colors duration-300 group-hover:bg-volt">
          <Icon name={item.icon} className="h-7 w-7" />
        </div>
        <h3 className="mt-6 font-display text-xl uppercase tracking-tight text-ink">
          {item.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-steel">{item.text}</p>
        <button
          onClick={() => scrollToSection('#contact')}
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-ink"
        >
          {offers.linkLabel}
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover:translate-x-1.5"
          >
            →
          </span>
        </button>
      </div>
    </motion.article>
  )
}

export default function Offers() {
  return (
    <section id="offres" className="bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker={offers.kicker} title={offers.title} intro={offers.intro} />
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offers.items.map((item, i) => (
            <OfferCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
