'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from '@phosphor-icons/react'
import { fadeUp, fadeOnly, stagger, tapScale } from '@/lib/motion'

const PROJECTS = [
  {
    slug:        'perplexity-clone',
    title:       'Perplexity Clone',
    description: 'A full-stack AI search engine — natural language queries resolved through live web retrieval, LLM synthesis, and cited answers.',
    stack:       ['TypeScript', 'Next.js', 'OpenAI'],
    href:        'https://github.com/Ultron011/perplexity-clone',
    kanji:       '検索',
    number:      '01',
  },
  {
    slug:        'maitri-ai',
    title:       'Maitri AI',
    description: 'Transformer-based multimodal emotion recognition. Real-time inference via FastAPI and WebRTC, sub-300ms latency, 90%+ accuracy.',
    stack:       ['Python', 'FastAPI', 'WebRTC'],
    href:        'https://github.com/Ultron011/Maitri-AI',
    kanji:       '感情',
    number:      '02',
  },
]

export function Projects() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduced = useReducedMotion()
  const item = reduced ? fadeOnly : fadeUp

  return (
    <section id="projects" ref={ref} className="relative" aria-label="Projects">
      <div className="mx-auto w-full max-w-[1280px] px-6 py-16 md:px-16 md:py-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col gap-12"
        >
          {/* Header */}
          <motion.div variants={item} className="flex items-end justify-between">
            <span className="section-label" style={{ fontSize: 'clamp(1.8rem, 6vw, 4rem)' }} aria-hidden>
              Projects
            </span>
            <motion.a
              href="https://github.com/Ultron011"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted"
              style={{ transition: 'color 200ms cubic-bezier(0.23,1,0.32,1)' }}
              whileHover={{ color: 'oklch(15% 0.01 75)' } as never}
            >
              All work <ArrowUpRight size={12} weight="bold" aria-hidden />
            </motion.a>
          </motion.div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {PROJECTS.map((p) => (
              <motion.a
                key={p.slug}
                variants={item}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl p-8 focus-visible:outline-none"
                style={{
                  backgroundColor: 'oklch(22% 0.03 75)',
                  minHeight: 'clamp(260px, 40vw, 320px)',
                  transition: 'background-color 220ms cubic-bezier(0.23,1,0.32,1)',
                }}
                whileHover={{
                  y: -6,
                  backgroundColor: 'oklch(26% 0.045 72)',
                  transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] },
                } as never}
                whileTap={tapScale}
              >
                {/* Kanji — bg visual, brightens on hover */}
                <div
                  className="pointer-events-none absolute right-6 top-4 select-none font-display font-bold leading-none"
                  style={{
                    fontSize: 'clamp(6rem, 12vw, 9rem)',
                    color: 'oklch(68% 0.16 72)',
                    opacity: 0.1,
                    letterSpacing: '-0.02em',
                    transition: 'opacity 220ms cubic-bezier(0.23,1,0.32,1)',
                  }}
                  aria-hidden
                >
                  {p.kanji}
                </div>

                {/* Top row: number + arrow */}
                <div className="relative flex items-start justify-between">
                  <span
                    className="font-mono text-xs font-bold tracking-[0.22em] uppercase"
                    style={{ color: 'oklch(68% 0.16 72 / 0.5)' }}
                  >
                    {p.number}
                  </span>
                  <motion.div
                    className="flex h-8 w-8 items-center justify-center rounded-full"
                    style={{ backgroundColor: 'oklch(68% 0.16 72)' }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1, transition: { duration: 0.16, ease: [0.23,1,0.32,1] } } as never}
                    aria-hidden
                  >
                    <ArrowUpRight size={14} weight="bold" style={{ color: 'oklch(22% 0.03 75)' }} />
                  </motion.div>
                </div>

                {/* Bottom: content */}
                <div className="relative flex flex-col gap-3 mt-auto pt-16">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: 'oklch(68% 0.16 72 / 0.55)' }}
                  >
                    {p.kanji}
                  </span>
                  <h3
                    className="font-display tracking-[-0.025em]"
                    style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)', fontWeight: 700, color: 'oklch(92% 0.04 78)' }}
                  >
                    {p.title}
                  </h3>
                  <p className="font-body text-sm leading-[1.65]" style={{ color: 'oklch(72% 0.02 75)', maxWidth: '38ch' }}>
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {p.stack.map((s) => (
                      <span key={s} className="font-mono text-[11px] tracking-[0.12em] uppercase" style={{ color: 'oklch(68% 0.16 72 / 0.7)' }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  )
}
