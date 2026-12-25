'use client'

import { useEffect, useRef } from 'react'

const WAIT = 90
// `lg`, where a list sits beside its preview. Below it a preview may open between the rows, and move them under the pointer.
const DESKTOP = '(hover: hover) and (min-width: 64rem)'

export type Side = 'left' | 'right' | 'below' | 'above'

/** How far the pointer moved towards the preview, and how far across. */
const travel = ({ movementX: x, movementY: y }: React.MouseEvent, side: Side) =>
  side === 'right' || side === 'left' ? [side === 'right' ? x : -x, Math.abs(y)] : [side === 'below' ? y : -y, Math.abs(x)]

/**
 * Lets a row or tab be chosen by pointing at it: `{...hover(() => choose(index))}`. `side` is where the preview is.
 * The choice waits 90ms, and starts the wait again while the pointer is on its way to the preview, so rows it only
 * crosses stay unchosen. A page scrolling under a still pointer chooses nothing. Clicks, taps and keys keep their own
 * handler, with no wait.
 */
export function useHoverIntent(side: Side) {
  const timer = useRef(0)
  const entered = useRef(false)

  const cancel = () => {
    window.clearTimeout(timer.current)
    timer.current = 0
    entered.current = false
  }
  useEffect(() => cancel, [])

  return (choose: () => void) => ({
    onMouseEnter: () => {
      cancel()
      entered.current = window.matchMedia(DESKTOP).matches
    },
    onMouseMove: (event: React.MouseEvent) => {
      // Browsers report a move of zero when the page, not the pointer, has moved.
      if (!event.movementX && !event.movementY) return
      const [towards, across] = travel(event, side)
      const passing = timer.current > 0 && towards >= 3 && towards > across / 2
      if (!entered.current && !passing) return
      entered.current = false
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => {
        timer.current = 0
        choose()
      }, WAIT)
    },
    onMouseLeave: cancel,
    onClick: cancel,
  })
}
