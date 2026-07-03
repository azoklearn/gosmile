import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { nav, site } from '../config/site'
import { scrollToSection } from '../lib/lenis'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    scrollToSection(href)
  }

  const light = !scrolled && !open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled && !open ? 'border-b border-line bg-bone/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <button
          onClick={() => go('#top')}
          className={`font-display text-sm uppercase tracking-tight transition-colors sm:text-base ${
            light ? 'text-bone' : 'text-ink'
          } ${open ? 'relative z-50 text-bone' : ''}`}
          aria-label="Retour en haut du site Go Smile Coaching"
        >
          GO<span className="text-volt">·</span>SMILE
        </button>

        {/* Desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => go(item.href)}
                className={`group relative text-sm font-medium transition-colors ${
                  light ? 'text-bone/80 hover:text-bone' : 'text-steel hover:text-ink'
                }`}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-volt transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => go('#contact')}
              className="bg-volt px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-ink transition-transform duration-200 hover:-translate-y-0.5"
            >
              Appel découverte
            </button>
          </li>
        </ul>

        {/* Burger mobile */}
        <button
          onClick={() => setOpen(!open)}
          className={`relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden ${
            light || open ? 'text-bone' : 'text-ink'
          }`}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
        >
          <span
            className={`block h-0.5 w-6 bg-current transition-transform duration-300 ${
              open ? 'translate-y-1 rotate-45' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-transform duration-300 ${
              open ? '-translate-y-1 -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 md:hidden"
          >
            <ul className="space-y-2">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.4, ease: 'easeOut' }}
                >
                  <button
                    onClick={() => go(item.href)}
                    className="font-display text-4xl uppercase text-bone transition-colors hover:text-volt"
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <motion.button
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              onClick={() => go('#contact')}
              className="mt-10 w-fit bg-volt px-6 py-3 font-bold uppercase tracking-wide text-ink"
            >
              Appel découverte
            </motion.button>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-12 text-sm text-bone/50"
            >
              {site.name}, {site.city}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
