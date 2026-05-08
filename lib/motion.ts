/**
 * Emil Kowalski animation system.
 * Rules: only opacity + transform, always ease-out, never ease-in,
 * < 200ms for UI feedback, < 550ms for entrances, scale(0.97) on press.
 */

export const EASE_OUT    = [0.23, 1, 0.32, 1] as const
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const

/** Entrance: subtle rise + fade. Scale gives physical weight. */
export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 16,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.46,
      ease: EASE_OUT,
    },
  },
}

/** Opacity-only entrance — for elements where transform would cause layout shift */
export const fadeOnly = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.32, ease: EASE_OUT } },
}

/** Stagger container — 65ms cascade, 40ms initial delay */
export const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren:   0.04,
    },
  },
}

/** Card hover — subtle lift, snappy */
export const cardHover = {
  rest:  { y: 0,  transition: { duration: 0.18, ease: EASE_OUT } },
  hover: { y: -5, transition: { duration: 0.18, ease: EASE_OUT } },
}

/** Press feedback — scale down 3%, instant */
export const tapScale = { scale: 0.97, transition: { duration: 0.1 } }
