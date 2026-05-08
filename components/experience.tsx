'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { fadeUp, fadeOnly, stagger } from '@/lib/motion'

const ROLES = [
  {
    company:     'BeyondChats',
    role:        'Full-Stack Developer',
    period:      'Jan 2026 — Present',
    description:
      'Building full-stack features across the product — from API design to frontend interfaces — for an AI-powered customer support platform.',
  },
  {
    company:     'foan.ai',
    role:        'AI Engineer',
    period:      'Jan 2026 — Mar 2026',
    description:
      'Designed and shipped LLM-backed features: RAG pipelines, agentic workflows, and low-latency inference endpoints using FastAPI.',
  },
]

export function Experience() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduced = useReducedMotion()
  const item = reduced ? fadeOnly : fadeUp

  return (
    <section
      id="work"
      ref={ref}
      className="relative"
      aria-label="Work experience"
    >
      {/* Deco ink strokes — left edge, multiply blend */}
      <div className="pointer-events-none absolute -left-12 hidden select-none opacity-40 md:block" style={{ top: '-28vh' }} aria-hidden>
        <Image src="/deco-ink.png" alt="" width={384} height={384} style={{ mixBlendMode: 'multiply' }} />
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-6 py-16 md:px-16 md:py-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col gap-10"
        >
          {/* Section label */}
          <motion.div variants={item} className="relative z-10">
            <span
              className="section-label"
              style={{ fontSize: 'clamp(1.8rem, 6vw, 4rem)' }}
              aria-hidden
            >
              Experience
            </span>
          </motion.div>

          {/* Role list */}
          <div className="flex flex-col">
            {ROLES.map((r, i) => (
              <motion.div
                key={r.company}
                variants={item}
                className="relative py-8 first:pt-0"
                whileHover={{ x: 6, transition: { duration: 0.18, ease: [0.23,1,0.32,1] } } as never}
              >
                {i !== 0 && (
                  <div
                    className="absolute inset-x-0 top-0 h-px"
                    style={{ backgroundColor: 'oklch(50% 0.1 72 / 0.18)' }}
                  />
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex flex-col gap-1.5">
                    <h3
                      className="font-display tracking-[-0.03em] text-ink"
                      style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)', fontWeight: 700 }}
                    >
                      {r.company}
                    </h3>
                    <p
                      className="font-mono text-xs uppercase tracking-[0.18em]"
                      style={{ color: 'oklch(52% 0.14 72)' }}
                    >
                      {r.role}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-xs text-ink-muted tabular-nums">
                    {r.period}
                  </p>
                </div>

                <p className="mt-4 max-w-[52ch] font-body text-base leading-[1.65] text-ink-muted">
                  {r.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
