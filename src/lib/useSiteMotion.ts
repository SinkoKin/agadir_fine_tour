import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Editorial motion system: one cinematic entrance for the hero, restrained
 * scroll reveals for content, and shallow parallax on photography.
 * Everything is skipped entirely for visitors who prefer reduced motion.
 */
export function useSiteMotion(): void {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const context = gsap.context(() => {
      /* ---------- Hero entrance ---------- */
      const hero = document.querySelector('.hero')
      if (hero) {
        const timeline = gsap.timeline({
          defaults: { ease: 'power4.out' },
          delay: 0.12,
        })

        timeline
          .from('.hero__media img', {
            scale: 1.12,
            duration: 2.2,
            ease: 'power2.out',
          })
          .from(
            '.hero__eyebrow',
            { y: 18, opacity: 0, duration: 0.8 },
            0.25,
          )
          .from(
            '.hero__title-line > span',
            { yPercent: 118, rotate: 2, duration: 1.25, stagger: 0.13 },
            0.25,
          )
          .from('.hero__lede', { y: 24, opacity: 0, duration: 0.9 }, 0.85)
          .from('.hero__actions > *', { y: 18, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.98)
          .from('.hero__aside', { x: 26, opacity: 0, duration: 0.9 }, 1.05)
          .from('.hero__coords, .hero__scroll', { opacity: 0, duration: 1.1 }, 1.15)
          .from('.hero__horizon', { opacity: 0, duration: 0.9 }, 1.2)

        /* Gentle scroll departure */
        gsap.to('.hero__media img', {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
        gsap.to('.hero__content', {
          yPercent: -7,
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      /* ---------- Section reveals ---------- */
      gsap.utils.toArray<HTMLElement>('.js-reveal').forEach((element) => {
        gsap.from(element, {
          y: 34,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        })
      })

      /* ---------- Image reveals ---------- */
      gsap.utils.toArray<HTMLElement>('.js-reveal-media').forEach((element) => {
        const image = element.querySelector('img')
        const trigger = {
          trigger: element,
          start: 'top 88%',
          once: true,
        }

        gsap.from(element, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 1.15,
          ease: 'power3.inOut',
          scrollTrigger: trigger,
        })

        if (image) {
          gsap.from(image, {
            scale: 1.14,
            duration: 1.5,
            ease: 'power3.out',
            scrollTrigger: trigger,
          })
        }
      })

      /* ---------- Subtle parallax inside framed images ---------- */
      gsap.utils.toArray<HTMLElement>('.js-parallax').forEach((element) => {
        gsap.set(element, { scale: 1.08 })
        gsap.fromTo(
          element,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: element.parentElement ?? element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })

      /* ---------- Activity cards ---------- */
      const cards = gsap.utils.toArray<HTMLElement>('.activity-card')
      if (cards.length) {
        gsap.set(cards, { opacity: 0, y: 40 })
        ScrollTrigger.batch(cards, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.08,
              overwrite: true,
            })
          },
        })
      }

      /* ---------- Footer reveal ---------- */
      const footer = document.querySelector('.footer__top')
      if (footer) {
        gsap.from(footer, {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.footer',
            start: 'top 85%',
            once: true,
          },
        })
      }
    })

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const timer = window.setTimeout(refresh, 900)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('load', refresh)
      context.revert()
    }
  }, [])
}
