'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { List, X } from '@phosphor-icons/react'
import { EASE_OUT } from '@/lib/motion'

const NAV_LINKS = [
  { label: 'Experience', href: '#work'     },
  { label: 'Projects',   href: '#projects' },
  { label: 'Contact',    href: '#contact'  },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on resize to md+
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e: MediaQueryListEvent) => { if (e.matches) setOpen(false) }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 border-0 outline-none"
        style={{
          backgroundColor: scrolled || open ? 'oklch(79% 0.1 78 / 0.92)' : 'transparent',
          backdropFilter:  scrolled || open ? 'blur(14px) saturate(1.4)' : 'none',
          WebkitBackdropFilter: scrolled || open ? 'blur(14px) saturate(1.4)' : 'none',
          transition: 'background-color 280ms cubic-bezier(0.23,1,0.32,1)',
        }}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[1280px] items-center justify-between px-6 md:pl-4 md:pr-16">

          <a href="#" aria-label="Home" className="nav-link font-display text-xl font-bold tracking-[-0.04em] text-ink">
            SK
          </a>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-9 list-none p-0 m-0">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="nav-link font-body text-[0.9375rem] font-medium text-ink-muted hover:text-ink"
                    style={{ transition: 'color 200ms cubic-bezier(0.23,1,0.32,1)' }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile menu toggle */}
          <motion.button
            className="flex md:hidden items-center justify-center h-10 w-10 rounded-full text-ink"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(o => !o)}
            whileTap={{ scale: 0.92 }}
            style={{ backgroundColor: open ? 'oklch(38% 0.12 72 / 0.12)' : 'transparent', transition: 'background-color 180ms cubic-bezier(0.23,1,0.32,1)' }}
          >
            {open ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </motion.button>
        </div>

        {/* Hairline */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{ backgroundColor: 'oklch(38% 0.12 72 / 0.18)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: scrolled || open ? 1 : 0 }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          aria-hidden
        />
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-x-0 top-[4.5rem] z-40 md:hidden"
            style={{ backgroundColor: 'oklch(79% 0.1 78 / 0.96)', backdropFilter: 'blur(14px)' }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
          >
            <nav aria-label="Mobile primary">
              <ul className="flex flex-col list-none p-0 m-0 px-6 py-4 gap-1">
                {NAV_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      onClick={() => setOpen(false)}
                      className="flex items-center py-3.5 font-body text-lg font-medium text-ink border-b"
                      style={{ borderColor: 'oklch(38% 0.12 72 / 0.12)', transition: 'color 180ms cubic-bezier(0.23,1,0.32,1)' }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
