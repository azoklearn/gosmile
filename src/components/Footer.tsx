import { footer, nav, site } from '../config/site'
import { scrollToSection } from '../lib/lenis'

export default function Footer() {
  return (
    <footer className="bg-ink py-16 text-bone">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-3xl uppercase tracking-tight">
              GO SMILE
              <br />
              <span className="text-volt">COACHING</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone/60">
              Coach sportif à {site.city}. Force, cardio, nutrition, mental — une méthode, tous les
              objectifs.
            </p>
          </div>

          <nav aria-label="Navigation pied de page">
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-sm text-bone/70 transition-colors hover:text-volt"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap gap-x-4 gap-y-2 md:max-w-[220px]">
            {footer.hashtags.map((tag) => (
              <a
                key={tag}
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-volt/80 transition-colors hover:text-volt"
              >
                {tag}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-bone/10 pt-8 text-xs text-bone/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} — {site.city}
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-bone">
              {footer.legal}
            </a>
            <p>{footer.credit}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
