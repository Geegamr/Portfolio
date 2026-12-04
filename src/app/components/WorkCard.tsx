import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Project } from '../../data/site'

const ease = [0.22, 1, 0.36, 1] as const

export function WorkCard({ project, index = 0 }: { project: Project; index?: number }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, delay: reduced ? 0 : index * 0.06, ease }}
      className="min-w-0"
    >
      <Link to={`/work/${project.slug}`} className="group block">
        <div className="overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-150 group-hover:border-line-strong">
          <div className="flex h-8 items-center justify-between border-b border-line bg-surface-2 px-3">
            <span className="meta text-faint">
              {project.category} · {project.year}
            </span>
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          </div>
          <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-surface">
            <img
              src={`${import.meta.env.BASE_URL}${project.cover.replace(/^\//, '')}`}
              alt={`${project.title}, ${project.category.toLowerCase()}`}
              className="max-h-full w-full object-contain"
              loading="lazy"
            />
          </div>
        </div>
        <h3 className="font-display mt-5 text-2xl text-fg">{project.title}</h3>
        <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">{project.summary}</p>
        <p className="meta mt-4 text-faint">{project.deliverables.join(' · ')}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors group-hover:text-accent">
          Read the case study
          <span className="sr-only">for {project.title}</span>
          <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
        </span>
      </Link>
    </motion.div>
  )
}
