import { useLayoutEffect, useRef } from 'react'

type RevealTextProps = {
  text: string
  className?: string
  as?: 'p' | 'h2' | 'h3' | 'div'
}

/**
 * Reveal de texte ligne par ligne : le texte est splitté en mots,
 * les mots sont regroupés par ligne (offsetTop) puis révélés
 * (translateY + opacity) avec un stagger de 0.08 s par ligne.
 * Implémenté en transitions CSS + IntersectionObserver (robuste,
 * GPU-only, et neutralisé par prefers-reduced-motion dans le CSS).
 */
export default function RevealText({ text, className = '', as = 'p' }: RevealTextProps) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const words = Array.from(el.querySelectorAll<HTMLElement>('.rw'))
    const assignDelays = () => {
      const lineTops = Array.from(new Set(words.map((w) => Math.round(w.offsetTop)))).sort(
        (a, b) => a - b,
      )
      words.forEach((w) => {
        const line = lineTops.indexOf(Math.round(w.offsetTop))
        w.style.transitionDelay = `${Math.max(0, line) * 0.08}s`
      })
    }
    assignDelays()
    // Recalcule si les fontes chargent après coup
    document.fonts?.ready.then(assignDelays).catch(() => {})

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('rv-in')
            io.disconnect()
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [text])

  const Tag = as
  return (
    <Tag ref={ref as never} className={`rv ${className}`} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom">
          <span className="rw inline-block will-change-transform">{word}&nbsp;</span>
        </span>
      ))}
    </Tag>
  )
}
