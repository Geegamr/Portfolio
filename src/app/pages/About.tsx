import { ArrowUpRight } from 'lucide-react'

import { site } from '../../data/site'
import { Frame, Lines, Reveal } from '../components/motion'

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pb-8 pt-28 sm:px-8 sm:pt-36">
      <Lines as="h1" className="font-display text-balance text-[clamp(40px,6.5vw,88px)]" lines={['Developer, builder,', 'occasional toolmaker']} />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <Frame src="/images/portrait.jpg" alt={`${site.name} sitting outside at night`} className="portrait-photo aspect-[3/4] w-full max-w-[440px]" />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-under inline-flex min-h-6 items-center gap-1 text-muted transition-colors hover:text-fg">
                  {s.label}
                  <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <div>
          <Reveal className="text-pretty text-lg leading-relaxed text-fg">
            <p>
              If I have a problem and I can fix it with code, I will. That is the line from my GitHub bio, and it is the most accurate thing I can say about how I work: almost everything here started as a problem I had.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-7 flex flex-col gap-5 text-base leading-relaxed text-muted">
            <p>
              I write Rust and TypeScript, reach for Python when a script is the honest answer, and ship desktop apps with Tauri and Electron. The common thread is tools that stay small and work without asking anyone to create an account.
            </p>
            <p>
              I live in {site.location}. Away from the keyboard I am usually playing the games those launchers are for, or thinking about the next tool to build.
            </p>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
