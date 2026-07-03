import { useLayoutEffect, useRef } from 'react'
import { gsap, MOTION_OK } from '../../lib/gsap'
import RevealText from './RevealText'

type SectionHeadingProps = {
  kicker: string
  title: string
  intro?: string
  dark?: boolean
  className?: string
}

/** Kicker + titre display + soulignement jaune qui se dessine au scroll */
export default function SectionHeading({
  kicker,
  title,
  intro,
  dark = false,
  className = '',
}: SectionHeadingProps) {
  const underlineRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = underlineRef.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        },
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <div className={className}>
      <p
        className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] ${
          dark ? 'text-volt' : 'text-ink'
        }`}
      >
        <span className="inline-block h-2 w-2 bg-volt" aria-hidden="true" />
        {kicker}
      </p>
      <RevealText
        as="h2"
        text={title}
        className={`font-display text-4xl uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl ${
          dark ? 'text-bone' : 'text-ink'
        }`}
      />
      <span
        ref={underlineRef}
        aria-hidden="true"
        className="mt-5 block h-1.5 w-24 origin-left bg-volt"
      />
      {intro && (
        <RevealText
          text={intro}
          className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${
            dark ? 'text-bone/70' : 'text-steel'
          }`}
        />
      )}
    </div>
  )
}
