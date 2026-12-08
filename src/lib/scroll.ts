import { useEffect, type MouseEvent as ReactMouseEvent } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null
let scrollLocks = 0

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useSmoothScroll(): void {
  useEffect(() => {
    if (reducedMotion()) return

    const instance = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.35,
      smoothWheel: true,
    })
    lenis = instance

    instance.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      instance.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      gsap.ticker.remove(raf)
      instance.destroy()
      if (lenis === instance) lenis = null
    }
  }, [])
}

export function scrollToSelector(selector: string): void {
  const element = document.querySelector<HTMLElement>(selector)
  if (!element) return

  if (lenis && !reducedMotion()) {
    lenis.scrollTo(element, { duration: 1.15 })
  } else {
    element.scrollIntoView({
      behavior: reducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    })
  }
}

export function scrollToTop(): void {
  if (lenis && !reducedMotion()) {
    lenis.scrollTo(0, { duration: 1.1 })
  } else {
    window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }
}

export function lockScroll(): void {
  scrollLocks += 1
  if (scrollLocks === 1) {
    lenis?.stop()
    document.documentElement.classList.add('is-scroll-locked')
    document.body.classList.add('is-scroll-locked')
  }
}

export function unlockScroll(): void {
  scrollLocks = Math.max(0, scrollLocks - 1)
  if (scrollLocks === 0) {
    lenis?.start()
    document.documentElement.classList.remove('is-scroll-locked')
    document.body.classList.remove('is-scroll-locked')
  }
}

export function handleAnchorClick(
  event: ReactMouseEvent<HTMLAnchorElement>,
  selector: string,
): void {
  event.preventDefault()
  scrollToSelector(selector)
  window.history.replaceState(null, '', selector)
}
