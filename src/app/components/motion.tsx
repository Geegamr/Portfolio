import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef, type ReactNode } from 'react'

import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Lines of text that rise out of a mask, one after another. The wrapper is
 * what gets observed: a line translated out of its overflow-hidden mask has
 * no visible area, so observing the line itself would never fire.
 */
export function Lines({ lines, className, delay = 0, as: Tag = 'h1' }: { lines: ReactNode[]; className?: string; delay?: number; as?: 'h1' | 'h2' | 'p' }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -5% 0px' })
  const reduced = useReducedMotion()
  if (reduced) {
    return (
      <Tag ref={ref} className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    )
  }
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span className="block" initial={{ y: '110%' }} animate={inView ? { y: 0 } : { y: '110%' }} transition={{ duration: 0.8, delay: delay + i * 0.08, ease }}>
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function Reveal({ children, delay = 0, className, y = 16 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** An image in a standing frame. No parallax: the picture stays put. */
export function Frame({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cx('image-frame relative overflow-hidden rounded-2xl', className)}>
      <img src={src.startsWith('http') ? src : `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`} alt={alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
    </div>
  )
}
