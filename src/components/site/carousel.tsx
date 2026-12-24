'use client'

import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useDemo } from '@/components/hubs/sim/console'
import { GlideList } from '@/components/site/glide'
import { IconButton } from '@/components/ui/intellve-ui'
import { cn } from '@/lib/utils'

const SECONDS = 4

/**
 * A scroll-snapping row of `count` cards that moves on by itself and starts again after the last one. It waits while the
 * pointer or focus is on a card, and touching a card stops it. `list` names the cards shown, so a filter starts from the first.
 */
export function useCarousel(count: number, list: string) {
  // First and last card in view.
  const [[first, last], setRange] = useState([0, 0])
  const { ref: track, paused, setPaused, setHeld } = useDemo<HTMLUListElement>({ seconds: SECONDS, onTick: () => step(1) })

  // The position follows the track's real scroll position, however it was moved.
  useEffect(() => {
    const element = track.current
    if (!element) return
    // Scroll snapping follows the old first card when the list changes; start from the new first card.
    element.scrollTo({ left: 0 })
    const measure = () => {
      const size = cardSize(element)
      if (!size) return
      const { scrollLeft, clientWidth, scrollWidth } = element
      const { paddingLeft, columnGap } = getComputedStyle(element)
      const visible = Math.max(1, Math.floor((clientWidth - parseFloat(paddingLeft) + parseFloat(columnGap)) / size))
      const atEnd = scrollLeft + clientWidth > scrollWidth - 8
      const end = count - 1
      const from = atEnd ? Math.max(0, end - visible + 1) : Math.min(end, Math.round(scrollLeft / size))
      const to = Math.min(end, from + visible - 1)
      setRange((range) => (range[0] === from && range[1] === to ? range : [from, to]))
    }
    measure()
    element.addEventListener('scroll', measure, { passive: true })
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => {
      element.removeEventListener('scroll', measure)
      observer.disconnect()
    }
  }, [track, list, count])

  /** One card on or back, going round at either end. */
  const step = (by: 1 | -1) => {
    const element = track.current
    if (!element) return
    const next = by > 0 ? (last >= count - 1 ? 0 : first + 1) : first === 0 ? count - 1 : first - 1
    element.scrollTo({
      left: next * cardSize(element),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  return {
    track,
    /** For the element around the cards. */
    hold: {
      onPointerEnter: (event: React.PointerEvent) => event.pointerType === 'mouse' && setHeld(true),
      onPointerLeave: () => setHeld(false),
      onFocus: () => setHeld(true),
      onBlur: () => setHeld(false),
      onPointerDown: () => setPaused(true),
    },
    controls: { step, paused, setPaused, fits: first === 0 && last === count - 1 },
  }
}

/** A card's width and the gap after it. */
function cardSize(track: HTMLElement) {
  const card = track.querySelector('li')
  return card ? card.offsetWidth + parseFloat(getComputedStyle(track).columnGap) : 0
}

/** Pause, back and on. The arrows stop the carousel too: whoever uses them has taken over. `noun` is what one card is. */
export function CarouselControls({ noun, controls, className }: { noun: string; controls: ReturnType<typeof useCarousel>['controls']; className?: string }) {
  const { step, paused, setPaused, fits } = controls
  const Icon = paused ? Play : Pause
  const move = (by: 1 | -1) => {
    setPaused(true)
    step(by)
  }
  return (
    <div className={cn('flex gap-1 sm:gap-2', fits && 'invisible', className)}>
      <IconButton aria-label={paused ? 'Play carousel' : 'Pause carousel'} onClick={() => setPaused(!paused)} className="motion-reduce:hidden">
        <Icon aria-hidden className="size-4" />
      </IconButton>
      <IconButton aria-label={`Previous ${noun}`} onClick={() => move(-1)}>
        <ArrowLeft aria-hidden className="size-5" />
      </IconButton>
      <IconButton aria-label={`Next ${noun}`} onClick={() => move(1)}>
        <ArrowRight aria-hidden className="size-5" />
      </IconButton>
    </div>
  )
}

/** A `GlideList` of `count` cards that is a carousel on phones and whatever grid `className` sets from tablet up. */
export function GlideCarousel({ noun, count, initial, className, children }: { noun: string; count: number; initial: string; className?: string; children: React.ReactNode }) {
  const { track, hold, controls } = useCarousel(count, initial)
  return (
    <>
      <GlideList ref={track} {...hold} initial={initial} className={className}>
        {children}
      </GlideList>
      <CarouselControls noun={noun} controls={controls} className="mt-4 justify-end md:hidden" />
    </>
  )
}
