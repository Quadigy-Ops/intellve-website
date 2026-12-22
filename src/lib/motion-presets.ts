// The site's only animation settings. See "Motion" in DESIGN.md. Reduced motion is handled site-wide by
// MotionProvider, so nothing here needs to check for it.

/** Fast start, long settle. Every timed animation uses it. */
export const ease = [0.16, 1, 0.3, 1] as const

/** Highlights that travel (`layoutId` tab lines, filter pills, lit cards) and layout changes. */
export const spring = { type: 'spring', bounce: 0.14, visualDuration: 0.4 } as const

/** Buttons under the finger. */
export const tap = { scale: 0.98 }
export const tapSpring = { type: 'spring', bounce: 0.2, visualDuration: 0.2 } as const

/** Content replaced in place: tab panels, menus, form fields. */
export const swap = { duration: 0.35, ease } as const

/** Something on its way out. Quicker than anything arriving. */
export const leave = { duration: 0.15 } as const

/** Hero photographs easing into place on load. */
export const settle = { duration: 1.4, ease } as const

/** Something appearing on load. */
export const enter = (delay = 0) => ({ duration: 0.6, delay, ease })

/** Line art drawing itself. `order` staggers its lines. */
export const draw = (order = 0, delay = 0) => ({ duration: 1, delay: delay + order * 0.07, ease })

/** Cards and panels rising into view once. Used through the `Reveal` component. */
export const reveal = (order = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay: order * 0.07, ease },
})

/** Cards joining and leaving a filtered list, inside AnimatePresence. */
export const filtered = {
  initial: { opacity: 0, scale: 0.97 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.97, transition: leave },
}
