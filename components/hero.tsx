'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from '@phosphor-icons/react'
import { fadeUp, fadeOnly, stagger, tapScale } from '@/lib/motion'

export function Hero() {
  const reduced = useReducedMotion()
  const item = reduced ? fadeOnly : fadeUp

  return (
    <section className="relative min-h-[100dvh] overflow-hidden" aria-label="Introduction">

      {/* ── Deco ink — mobile only, left side ─────────────────────── */}
      <div className="pointer-events-none absolute left-0 top-10 select-none opacity-40 md:hidden" style={{ width: '85vw' }} aria-hidden>
        <Image src="/deco-ink.png" alt="" width={560} height={780} className="w-full h-auto" style={{ mixBlendMode: 'multiply' }} />
      </div>

      {/* ── Desktop: left veil for text contrast ──────────────────── */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-[65%] md:block"
        style={{ background: 'radial-gradient(ellipse 100% 90% at 20% 50%, oklch(79% 0.1 78 / 0.78) 0%, transparent 100%)' }}
        aria-hidden
      />

      {/* ── Desktop: profile image absolute right ─────────────────── */}
      <motion.div
        className="absolute bottom-0 right-0 hidden md:block pointer-events-none select-none"
        style={{ width: 'clamp(340px, 40vw, 580px)' }}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
        aria-hidden
      >
        <Image src="/profile.png" alt="" width={580} height={580} className="w-full object-contain object-bottom" priority />
      </motion.div>

      {/* ── Mobile layout: image top, text bottom ─────────────────── */}
      <div className="flex flex-col md:hidden">
        {/* Profile image — cinematic full-bleed portrait */}
        <motion.div
          className="relative w-full"
          style={{ height: '62vh', marginTop: '4.5rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
        >
          <Image
            src="/profile.png"
            alt="Saurabh Kumar"
            fill
            className="object-cover object-top"
            priority
          />
          {/* Gradient fade into text section */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0"
            style={{ height: '45%', background: 'linear-gradient(to bottom, transparent 0%, oklch(79% 0.1 78) 100%)' }}
            aria-hidden
          />
        </motion.div>

        {/* Text below image */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center gap-5 px-6 pb-16 pt-2"
        >
          <motion.p variants={item} className="font-mono text-[10px] uppercase tracking-[0.26em]" style={{ color: 'oklch(38% 0.12 72)' }}>
            Full-Stack Developer&nbsp;·&nbsp;AI Engineer
          </motion.p>
          <motion.h1
            variants={item}
            className="font-display leading-[0.84] tracking-[-0.05em] text-ink"
            style={{ fontSize: 'clamp(3.2rem, 12vw, 5rem)', fontWeight: 700 }}
          >
            Saurabh<br />Kumar
          </motion.h1>
          <motion.p variants={item} className="max-w-[32ch] font-body text-base leading-[1.7] text-ink-muted">
            Building end-to-end AI systems — from low-latency inference pipelines to the interfaces people actually use.
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <motion.a
              href="#contact"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              style={{ backgroundColor: 'oklch(38% 0.12 72)', color: 'oklch(95% 0.04 78)', fontFamily: 'var(--font-body)' }}
              whileHover={{ scale: 1.03, transition: { duration: 0.16, ease: [0.23,1,0.32,1] } } as never}
              whileTap={tapScale}
            >
              Get in touch <ArrowRight size={14} weight="bold" aria-hidden />
            </motion.a>
            <motion.a
              href="#work"
              className="btn-ghost inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium"
              style={{ borderColor: 'oklch(38% 0.12 72 / 0.35)', color: 'oklch(38% 0.12 72)', fontFamily: 'var(--font-body)' }}
              whileTap={tapScale}
            >
              View work
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Desktop layout: centered vertically, text left ─────────── */}
      <div className="relative z-10 hidden md:flex min-h-[100dvh] items-center">
        <div className="mx-auto w-full max-w-[1280px] px-16">
          <div className="relative max-w-[48%]">

            {/* Vertical poem in gutter */}
            <motion.div
              className="absolute right-full top-0 bottom-0 mr-7 flex flex-col items-center gap-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.2, ease: [0.23, 1, 0.32, 1] }}
              aria-hidden
            >
              <div className="w-px flex-1" style={{ backgroundColor: 'oklch(38% 0.12 72 / 0.25)', minHeight: '4rem' }} />
              <span className="font-mono text-[11px] font-bold text-ink py-5 select-none" style={{ writingMode: 'vertical-rl', opacity: 0.5, letterSpacing: '0.22em' }}>
                未来を創り&nbsp;·&nbsp;共に歩む&nbsp;·&nbsp;新しい道を拓く
              </span>
              <div className="w-px flex-1" style={{ backgroundColor: 'oklch(38% 0.12 72 / 0.25)', minHeight: '4rem' }} />
              <div className="mt-2 h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'oklch(52% 0.14 72 / 0.6)' }} />
            </motion.div>

            {/* Text stack */}
            <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col items-start gap-7">
              <motion.p variants={item} className="font-mono text-[11px] uppercase tracking-[0.26em]" style={{ color: 'oklch(38% 0.12 72)' }}>
                Full-Stack Developer&nbsp;·&nbsp;AI Engineer
              </motion.p>
              <motion.h1
                variants={item}
                className="font-display leading-[0.84] tracking-[-0.05em] text-ink"
                style={{ fontSize: 'clamp(4.2rem, 10vw, 9.5rem)', fontWeight: 700 }}
              >
                Saurabh<br />Kumar
              </motion.h1>
              <motion.p variants={item} className="max-w-[36ch] font-body text-lg leading-[1.7] text-ink-muted">
                Building end-to-end AI systems — from low-latency inference pipelines to the interfaces people actually use.
              </motion.p>
              <motion.div variants={item} className="flex flex-wrap items-center gap-3 pt-1">
                <motion.a
                  href="#contact"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold"
                  style={{ backgroundColor: 'oklch(38% 0.12 72)', color: 'oklch(95% 0.04 78)', fontFamily: 'var(--font-body)' }}
                  whileHover={{ scale: 1.03, transition: { duration: 0.16, ease: [0.23,1,0.32,1] } } as never}
                  whileTap={tapScale}
                >
                  Get in touch <ArrowRight size={15} weight="bold" aria-hidden />
                </motion.a>
                <motion.a
                  href="#work"
                  className="btn-ghost inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-base font-medium"
                  style={{ borderColor: 'oklch(38% 0.12 72 / 0.35)', color: 'oklch(38% 0.12 72)', fontFamily: 'var(--font-body)' }}
                  whileHover={{ scale: 1.03, transition: { duration: 0.16, ease: [0.23,1,0.32,1] } } as never}
                  whileTap={tapScale}
                >
                  View work
                </motion.a>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </div>

    </section>
  )
}
