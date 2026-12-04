import { ArrowUpRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { site } from '../../data/site'
import { Lines, Reveal } from './motion'
import { useLocalTime } from './Nav'

export function Footer() {
  const time = useLocalTime()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const emailDraftUrl = `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio contact: ${form.name}`)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
    const openEmailFallback = (message: string) => {
      setError(message)
      setState('error')
      window.location.href = emailDraftUrl
    }

    if (!accessKey) {
      openEmailFallback('The form couldn’t send, so I’ve opened an email draft instead.')
      return
    }

    try {
      const payload = new FormData()
      payload.append('access_key', accessKey)
      payload.append('name', form.name)
      payload.append('email', form.email)
      payload.append('replyto', form.email)
      payload.append('message', form.message)
      payload.append('subject', `Portfolio contact: ${form.name}`)

      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: payload })
      const result = (await response.json().catch(() => null)) as { success?: boolean } | null
      if (response.ok && result?.success) {
        setState('done')
        return
      }

      openEmailFallback('The form couldn’t send, so I’ve opened an email draft instead.')
    } catch {
      openEmailFallback('The form couldn’t reach the server, so I’ve opened an email draft instead.')
    }
  }

  const field = 'h-12 w-full rounded-xl border border-line-strong bg-transparent px-4 text-base text-fg transition-colors placeholder:text-faint focus:border-accent'
  const firstName = form.name.trim().split(/\s+/)[0] || 'there'

  return (
    <footer id="contact" className="mt-24 border-t border-line sm:mt-32">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <Lines as="h2" className="font-display text-[clamp(40px,6.5vw,88px)]" lines={['Let’s make', 'something good']} />
            <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <a href={`mailto:${site.email}`} className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-soft">
                {site.email}
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </a>
              <p className="text-sm text-muted">{site.available ? 'Open to new projects' : 'Fully booked right now'}</p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            {state === 'done' ? (
              <div role="status" aria-live="polite" className="flex h-full min-h-[280px] flex-col justify-center rounded-2xl border border-line bg-surface p-8 sm:p-10">
                <p className="meta text-accent">Message sent</p>
                <h3 className="font-display mt-3 text-3xl">Thanks, {firstName}.</h3>
                <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">Your message is in my inbox.</p>
              </div>
            ) : (
              <form onSubmit={submit} aria-label="Tell me about your project" className="flex flex-col gap-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="sr-only" htmlFor="contact-name">
                    Your name
                  </label>
                  <input id="contact-name" name="name" autoComplete="name" required placeholder="Your name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <label className="sr-only" htmlFor="contact-email">
                    Email
                  </label>
                  <input id="contact-email" name="email" autoComplete="email" required type="email" placeholder="Email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <label className="sr-only" htmlFor="contact-message">
                  A few words about the project
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="A few words about the project"
                  className={`${field} h-auto min-h-[140px] resize-none py-3`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button type="submit" disabled={state === 'sending'} className="h-12 rounded-xl bg-accent px-6 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-soft disabled:opacity-50">
                  {state === 'sending' ? 'Sending…' : 'Send project enquiry'}
                </button>
                {state === 'error' && (
                  <div role="alert" className="text-sm text-danger">
                    <p>{error}</p>
                    <a href={emailDraftUrl} className="link-under mt-2 inline-block text-fg">
                      If your email app didn’t open, open the draft manually.
                    </a>
                  </div>
                )}
              </form>
            )}
          </Reveal>
        </div>

        <div className="mt-24 grid gap-6 border-t border-line pt-8 text-sm sm:grid-cols-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-under inline-flex min-h-6 items-center text-muted transition-colors hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="meta text-faint sm:text-center">
            {site.location} {time}
          </p>
          <p className="meta text-faint sm:text-right">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
