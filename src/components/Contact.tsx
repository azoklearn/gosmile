import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { contact, site } from '../config/site'
import SectionHeading from './ui/SectionHeading'

type FormData = {
  name: string
  email: string
  phone: string
  objective: string
  message: string
}

type Errors = Partial<Record<keyof FormData, string>>

const initialForm: FormData = { name: '', email: '', phone: '', objective: '', message: '' }

function validate(form: FormData): Errors {
  const errors: Errors = {}
  if (form.name.trim().length < 2) errors.name = 'Ton nom est requis (2 caractères min).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
    errors.email = 'Une adresse email valide est requise.'
  if (form.phone.trim() && !/^(\+33|0)[1-9](\s?\d{2}){4}$/.test(form.phone.trim()))
    errors.phone = 'Numéro français invalide (ex. 06 12 34 56 78).'
  if (!form.objective) errors.objective = 'Choisis ton objectif principal.'
  if (form.message.trim().length < 10)
    errors.message = 'Dis-m’en un peu plus (10 caractères min).'
  return errors
}

const inputClass = (hasError: boolean) =>
  `w-full border bg-bone px-4 py-3.5 text-ink placeholder:text-steel/60 outline-none transition-colors duration-200 focus:border-ink ${
    hasError ? 'border-red-400' : 'border-line'
  }`

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [field]: e.target.value })
    if (errors[field]) setErrors({ ...errors, [field]: undefined })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setSent(true)
  }

  const field = (name: keyof FormData) =>
    errors[name] && (
      <p role="alert" className="mt-1.5 text-sm text-red-500">
        {errors[name]}
      </p>
    )

  return (
    <section id="contact" className="border-t border-line bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-5 lg:gap-20">
          {/* Infos */}
          <div className="lg:col-span-2">
            <SectionHeading kicker={contact.kicker} title={contact.title} intro={contact.intro} />

            <dl className="mt-12 space-y-6">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.25em] text-steel">Lieu</dt>
                <dd className="mt-1 text-lg font-medium text-ink">
                  {site.city} & à distance
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.25em] text-steel">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${site.email}`}
                    className="text-lg font-medium text-ink underline decoration-volt decoration-2 underline-offset-4 hover:decoration-4"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.25em] text-steel">
                  Instagram
                </dt>
                <dd className="mt-1">
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-medium text-ink underline decoration-volt decoration-2 underline-offset-4 hover:decoration-4"
                  >
                    {site.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="flex h-full flex-col items-start justify-center border border-line bg-bone p-10"
                  role="status"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-volt">
                    <svg viewBox="0 0 24 24" className="h-7 w-7 stroke-ink" fill="none" strokeWidth="2.5" aria-hidden="true">
                      <path d="M4 12.5 9.5 18 20 6.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <h3 className="mt-6 font-display text-3xl uppercase tracking-tight text-ink">
                    {contact.success.title}
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-steel">{contact.success.text}</p>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 font-bold uppercase tracking-wide text-ink underline decoration-volt decoration-2 underline-offset-4"
                  >
                    {site.instagramHandle} ↗
                  </a>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-bold text-ink">
                      Nom *
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Ton nom"
                      value={form.name}
                      onChange={set('name')}
                      aria-invalid={!!errors.name}
                      className={inputClass(!!errors.name)}
                    />
                    {field('name')}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-ink">
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="ton@email.fr"
                      value={form.email}
                      onChange={set('email')}
                      aria-invalid={!!errors.email}
                      className={inputClass(!!errors.email)}
                    />
                    {field('email')}
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-ink">
                      Téléphone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="06 12 34 56 78"
                      value={form.phone}
                      onChange={set('phone')}
                      aria-invalid={!!errors.phone}
                      className={inputClass(!!errors.phone)}
                    />
                    {field('phone')}
                  </div>

                  <div>
                    <label htmlFor="objective" className="mb-1.5 block text-sm font-bold text-ink">
                      Objectif *
                    </label>
                    <select
                      id="objective"
                      value={form.objective}
                      onChange={set('objective')}
                      aria-invalid={!!errors.objective}
                      className={`${inputClass(!!errors.objective)} ${form.objective ? '' : 'text-steel/60'}`}
                    >
                      <option value="" disabled>
                        Choisir un objectif
                      </option>
                      {contact.objectives.map((obj) => (
                        <option key={obj} value={obj}>
                          {obj}
                        </option>
                      ))}
                    </select>
                    {field('objective')}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-1.5 block text-sm font-bold text-ink">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Ton objectif, ton niveau actuel, tes disponibilités…"
                      value={form.message}
                      onChange={set('message')}
                      aria-invalid={!!errors.message}
                      className={`${inputClass(!!errors.message)} resize-none`}
                    />
                    {field('message')}
                  </div>

                  <div className="sm:col-span-2">
                    <motion.button
                      type="submit"
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-volt px-8 py-5 font-display text-lg uppercase tracking-tight text-ink shadow-card transition-shadow hover:shadow-card-hover sm:text-xl"
                    >
                      {contact.cta}
                    </motion.button>
                    <p className="mt-3 text-center text-xs text-steel">
                      Réponse sous 24 h — appel de 20 min, gratuit et sans engagement.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
