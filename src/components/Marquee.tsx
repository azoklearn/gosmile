import { marqueeItems } from '../config/site'

type MarqueeProps = {
  reverse?: boolean
}

/** Bandeau jaune incliné, marquee infini des disciplines Hyrox */
export default function Marquee({ reverse = false }: MarqueeProps) {
  const content = marqueeItems.map((item, i) => (
    <span key={i} className="mx-6 inline-flex items-center gap-12">
      <span className="font-display text-xl uppercase tracking-tight text-ink sm:text-2xl">
        {item}
      </span>
      <span className="text-2xl text-ink" aria-hidden="true">
        —
      </span>
    </span>
  ))

  return (
    <div
      className={`relative z-10 -my-6 overflow-hidden ${reverse ? 'rotate-[2deg]' : 'rotate-[-2deg]'} scale-105`}
      aria-hidden="true"
    >
      <div className="bg-volt py-4 shadow-card">
        <div
          className={`animate-marquee flex w-max whitespace-nowrap ${reverse ? 'marquee-reverse' : ''}`}
        >
          <div className="flex shrink-0">{content}</div>
          <div className="flex shrink-0">{content}</div>
        </div>
      </div>
    </div>
  )
}
