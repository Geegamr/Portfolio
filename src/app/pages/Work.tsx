import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, projects } from '../../data/site'
import { cx } from '../lib/cx'
import { Lines, Reveal } from '../components/motion'

const ease = [0.22, 1, 0.36, 1] as const

export function Work() {
  const { slug } = useParams()
  const project = slug ? bySlug(slug) : undefined
  const reduced = useReducedMotion()
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    setActiveSlide(0)
  }, [slug])

  if (!project) return <Navigate to="/" replace />
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]
  const gallery = [{ src: project.cover, label: 'App overview' }, ...(project.screenshots ?? [])]
  const hasMultipleSlides = gallery.length > 1
  const activeImage = gallery[activeSlide] ?? gallery[0]
  const hasPreviousImage = activeSlide > 0
  const hasNextImage = activeSlide < gallery.length - 1

  function changeSlide(nextSlide: number) {
    if (nextSlide < 0 || nextSlide >= gallery.length || nextSlide === activeSlide) return
    setActiveSlide(nextSlide)
  }

  return (
    <article className="mx-auto max-w-[1400px] px-5 pb-8 pt-28 sm:px-8 sm:pt-36">
      <Link to="/#work" className="inline-flex min-h-6 items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
        <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} /> All work
      </Link>

      <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Lines as="h1" className="font-display text-[clamp(40px,7vw,96px)]" lines={[project.title]} />
        <Reveal delay={0.1} className="max-w-md text-pretty text-base leading-relaxed text-muted lg:pb-3">
          {project.summary}
        </Reveal>
      </div>

      {/* The gallery takes the shape of the shot rather than a fixed window, so
          a tall app window is shown whole and a wide one fills the width. */}
      <div
        role="region"
        aria-label={`${project.title} screenshots`}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            changeSlide(activeSlide - 1)
          } else if (event.key === 'ArrowRight') {
            event.preventDefault()
            changeSlide(activeSlide + 1)
          }
        }}
        className="mt-12 rounded-2xl border border-line bg-surface p-3 sm:p-5"
      >
        <div className="flex items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={activeImage.src}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduced ? undefined : { opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.2, ease }}
              src={`${import.meta.env.BASE_URL}${activeImage.src.replace(/^\//, '')}`}
              alt={`${project.title}, ${activeImage.label.toLowerCase()}`}
              className="max-h-[76svh] w-auto max-w-full rounded-lg object-contain"
            />
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <p className="meta text-faint">{hasMultipleSlides ? `${activeSlide + 1} / ${gallery.length} · ${activeImage.label}` : activeImage.label}</p>
        {hasMultipleSlides && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous image"
              disabled={!hasPreviousImage}
              onClick={() => changeSlide(activeSlide - 1)}
              className="flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-fg transition-colors hover:border-line-strong disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              disabled={!hasNextImage}
              onClick={() => changeSlide(activeSlide + 1)}
              className="flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-fg transition-colors hover:border-line-strong disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>

      {hasMultipleSlides && (
        <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {gallery.map((image, i) => (
            <li key={image.src}>
              <button
                type="button"
                aria-label={`Show ${image.label}`}
                aria-pressed={i === activeSlide}
                onClick={() => changeSlide(i)}
                className={cx(
                  'block w-full overflow-hidden rounded-lg border bg-surface transition-colors',
                  i === activeSlide ? 'border-accent' : 'border-line hover:border-line-strong',
                )}
              >
                <img src={`${import.meta.env.BASE_URL}${image.src.replace(/^\//, '')}`} alt="" className="aspect-[16/10] w-full object-cover object-top" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-16 grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-24">
        <Reveal>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-8 text-sm sm:grid-cols-2 lg:grid-cols-1">
            {[
              ['Client', project.client],
              ['Year', project.year],
              ['Role', project.role.join(', ')],
              ['Delivered', project.deliverables.join(', ')],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-line pt-3">
                <dt className="meta text-faint">{label}</dt>
                <dd className="mt-1 text-fg">{value}</dd>
              </div>
            ))}
            {project.link && (
              <div className="border-t border-line pt-3">
                <a href={project.link} target="_blank" rel="noreferrer" className="link-under inline-flex min-h-6 items-center gap-1 text-sm font-medium text-fg">
                  Source on GitHub
                  <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
                </a>
              </div>
            )}
          </dl>
        </Reveal>
        <div className="max-w-2xl">
          {project.body.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={`text-pretty leading-relaxed ${i === 0 ? 'font-display text-2xl leading-snug text-fg sm:text-3xl' : 'mt-5 text-base text-muted'}`}>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <Link to={`/work/${next.slug}`} className="group mt-24 grid min-h-[220px] items-center gap-8 rounded-2xl border border-line bg-surface px-6 py-10 transition-colors hover:border-line-strong sm:mt-32 sm:min-h-[280px] sm:grid-cols-[minmax(0,1fr)_240px] sm:gap-12 sm:px-10 sm:py-12">
        <div className="flex min-w-0 flex-col justify-center gap-4">
          <p className="meta text-faint">Next project</p>
          <h2 className="font-display text-[clamp(32px,5vw,64px)] leading-[0.98] text-fg">{next.title}</h2>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
            Explore project
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
          </span>
        </div>
        <span className="image-frame hidden aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line-strong sm:block">
          <img src={`${import.meta.env.BASE_URL}${next.cover.replace(/^\//, '')}`} alt="" className="size-full object-cover object-top" loading="lazy" />
        </span>
      </Link>
    </article>
  )
}
