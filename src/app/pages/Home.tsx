import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'

import { projects, services, site } from '../../data/site'
import { Frame, Lines, Reveal } from '../components/motion'
import { WorkCard } from '../components/WorkCard'

const ease = [0.22, 1, 0.36, 1] as const

export function Home() {
  const reduced = useReducedMotion()
  const years = projects.map((p) => Number(p.year))
  const first = Math.min(...years)
  const last = Math.max(...years)
  return (
    <>
      {/* Hero: the workbench, with the headline on its dark side */}
      <section className="relative isolate flex min-h-[100svh] items-start overflow-hidden bg-bg sm:items-center">
        <motion.div
          className="absolute inset-0"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0 : 1, ease }}
        >
          <picture>
            <source media="(max-width: 639px)" srcSet={`${import.meta.env.BASE_URL}images/hero-workbench-portrait.jpg`} />
            <img
              src={`${import.meta.env.BASE_URL}images/hero-workbench.jpg`}
              alt="A workbench at night under a single task lamp, with a compact black desktop device, a cable and a closed laptop."
              className="size-full object-cover"
            />
          </picture>
        </motion.div>
        <div aria-hidden className="hero-scrim absolute inset-0" />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-24">
          <motion.div initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.2, ease }} className="max-w-xl">
            <p className="meta text-faint">Desktop apps · Web tools · Open source</p>
            <h1 className="font-display mt-5 text-balance text-[clamp(40px,6.4vw,76px)] text-fg">Tools that stay on your machine.</h1>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted sm:mt-6 sm:text-lg [@media(max-height:560px)]:hidden">
              I build small desktop tools: an offline authenticator, a Minecraft launcher and a game shelf for ROMs. Rust and TypeScript mostly, Python when a script is the honest answer.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href={`mailto:${site.email}?subject=${encodeURIComponent('Let’s talk about a project')}`} className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-soft">
                Tell me what you’re building
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </a>
              <Link to="/#work" className="link-under inline-flex min-h-6 items-center text-sm font-medium text-fg">
                See selected work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <Frame src="/images/portrait.jpg" alt={`${site.name} sitting outside at night`} className="portrait-photo aspect-[3/4] w-full max-w-[440px]" />
          </Reveal>
          <div className="flex flex-col justify-center">
            <Lines as="h2" className="font-display text-[clamp(32px,4.6vw,56px)]" lines={['I build the tool', 'I wanted to use']} />
            <Reveal delay={0.1} className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted">
              <p>
                Most of what is here started as something I needed: an authenticator that does not phone home, a launcher that keeps modpacks in one place, a better way to browse a game library. Then I kept going until other people could use it too.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-7">
              <Link to="/about" className="link-under inline-flex min-h-6 items-center gap-1.5 text-sm font-medium text-fg">
                More about me
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="flex items-end justify-between gap-4">
          <Lines as="h2" className="font-display text-[clamp(32px,5vw,56px)]" lines={['Selected work']} />
          <Reveal className="meta hidden text-faint sm:block">
            {projects.length} projects · {first === last ? first : `${first}–${last}`}
          </Reveal>
        </div>
        <div className="mt-12 grid items-start gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <div className="flex items-end justify-between gap-4">
            <h3 className="font-display text-2xl text-fg sm:text-3xl">Minecraft mods</h3>
            <a href="https://www.curseforge.com/members/geegamr/projects" target="_blank" rel="noreferrer" className="link-under inline-flex min-h-6 shrink-0 items-center text-sm text-muted transition-colors hover:text-fg">
              All projects
            </a>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <a href="https://www.curseforge.com/minecraft/mc-mods/relic-hunter" target="_blank" rel="noreferrer" className="group flex min-h-36 flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-7">
              <div>
                <p className="meta text-faint">Forge 1.20.1</p>
                <h4 className="font-display mt-3 text-2xl text-fg">Relic Hunter</h4>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">Explore the world, take on bosses and collect relics on the path to a mega-boss.</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors group-hover:text-accent">
                View on CurseForge
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </span>
            </a>
            <a href="https://www.curseforge.com/minecraft/mc-mods/contra" target="_blank" rel="noreferrer" className="group flex min-h-36 flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-7">
              <div>
                <p className="meta text-faint">Forge 1.20.1</p>
                <h4 className="font-display mt-3 text-2xl text-fg">Contra</h4>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">Grow “stuff” and sell “stuff” in a mod built around real-life synthesis paths.</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors group-hover:text-accent">
                View on CurseForge
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <div>
              <Lines as="h2" className="font-display text-[clamp(32px,5vw,56px)]" lines={['What I do']} />
              <Reveal delay={0.1} className="mt-5 max-w-xs text-base leading-relaxed text-muted">
                Apps, desktop software and the occasional script, scoped to the problem in front of us.
              </Reveal>
              <Reveal delay={0.15} className="mt-8 max-w-sm border-t border-line pt-5 text-sm leading-relaxed text-muted">
                {site.projectProcess}
              </Reveal>
            </div>
            <Services />
          </div>
        </div>
      </section>
    </>
  )
}

function Services() {
  return (
    <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {services.map((s, i) => (
        <li key={s.title} className="border-t border-line pt-5">
          <div className="flex items-baseline gap-3">
            <span className="meta text-faint">0{i + 1}</span>
            <h3 className="font-display text-2xl text-fg">{s.title}</h3>
          </div>
          <p className="mt-3 text-pretty text-base leading-relaxed text-muted">{s.body}</p>
        </li>
      ))}
    </ul>
  )
}
