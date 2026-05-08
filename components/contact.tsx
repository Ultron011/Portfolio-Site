'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from '@phosphor-icons/react'
import { fadeUp, fadeOnly, stagger } from '@/lib/motion'

const LINKS = [
  { label: 'Email',    href: 'mailto:saurabhkrsingh7992388365@gmail.com' },
  { label: 'GitHub',   href: 'https://github.com/Ultron011' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/saurabh-kumar-8642262a0/' },
]

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduced = useReducedMotion()
  const item = reduced ? fadeOnly : fadeUp

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden"
      aria-label="Contact"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 py-16 md:px-16 md:py-24">

        {/* Two-column: text left, image box right */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1fr] md:items-center">

          {/* ── Left: text ──────────────────────────────────────────── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-10"
          >
            <motion.div variants={item}>
              <span
                className="section-label"
                style={{ fontSize: 'clamp(1.8rem, 6vw, 4rem)' }}
                aria-hidden
              >
                Contact
              </span>
            </motion.div>

            <motion.h2
              variants={item}
              className="font-display leading-[0.88] tracking-[-0.04em] text-ink"
              style={{ fontSize: 'clamp(3rem, 7.5vw, 7rem)', fontWeight: 700 }}
            >
              Let&rsquo;s build<br />
              <span style={{ color: 'oklch(52% 0.14 72)' }}>something.</span>
            </motion.h2>

            <motion.p
              variants={item}
              className="max-w-[38ch] font-body text-lg leading-[1.65] text-ink-muted"
            >
              Open to full-time roles, contracts, and interesting problems.
              Reach out and I&rsquo;ll get back to you.
            </motion.p>

            <motion.ul
              variants={item}
              className="flex flex-wrap items-center gap-x-10 gap-y-4 list-none p-0 m-0"
            >
              {LINKS.map(({ label, href }) => (
                <li key={label}>
                  <motion.a
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                    className="group inline-flex items-center gap-1.5 font-body text-base text-ink-muted"
                    whileHover={{ x: 3, transition: { duration: 0.16, ease: [0.23,1,0.32,1] } } as never}
                    whileTap={{ scale: 0.97, transition: { duration: 0.1 } } as never}
                  >
                    <span className="nav-link" style={{ transition: 'color 180ms cubic-bezier(0.23,1,0.32,1)' }}>
                      {label}
                    </span>
                    <ArrowUpRight
                      size={13}
                      weight="bold"
                      className="opacity-0 group-hover:opacity-100"
                      style={{ color: 'oklch(38% 0.12 72)', transition: 'opacity 180ms cubic-bezier(0.23,1,0.32,1)' }}
                      aria-hidden
                    />
                  </motion.a>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* ── Right: image — flush on desktop, full-width on mobile ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="md:block"
            style={{ marginRight: 'calc(-4rem - max(0px, (100vw - 1280px) / 2))' }}
          >
            <div className="relative w-full overflow-hidden rounded-2xl md:rounded-l-2xl md:rounded-r-none" style={{ aspectRatio: '4/3' }}>
              <Image
                src="/bg-texture-a.png"
                alt="Japanese ink art"
                fill
                className="object-cover object-center"
              />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Footer bar */}
      <div
        className="border-t"
        style={{ borderColor: 'oklch(50% 0.1 72 / 0.15)' }}
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-6 py-5 md:px-16">
          <span className="font-mono text-xs text-ink-muted">
            Saurabh Kumar &mdash; {new Date().getFullYear()}
          </span>
          <span className="font-mono text-xs" style={{ color: 'oklch(52% 0.14 72 / 0.65)' }}>
            Built with Next.js
          </span>
        </div>
      </div>
    </section>
  )
}
