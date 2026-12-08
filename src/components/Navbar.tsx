import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Logo } from './Logo'
import { defaultWhatsAppMessage, site } from '../data/site'
import { handleAnchorClick, lockScroll, scrollToSelector, unlockScroll } from '../lib/scroll'
import { waLink } from '../lib/whatsapp'

const links = [
  { href: '#experiences', label: 'Experiences' },
  { href: '#region', label: 'Region' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#why', label: 'About' },
  { href: '#book', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const progressRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      setScrolled(y > 64)

      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`
      }
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const ids = ['experiences', 'region', 'gallery', 'why', 'book']
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    lockScroll()

    const timer = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLAnchorElement>('a[data-menu-link]')?.focus()
    }, 320)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        window.setTimeout(() => toggleRef.current?.focus(), 0)
        return
      }

      if (event.key !== 'Tab') return
      const focusables = [
        ...(menuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? []),
        toggleRef.current,
      ].filter((element): element is HTMLElement => Boolean(element))

      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKeyDown)
      unlockScroll()
    }
  }, [menuOpen])

  useEffect(() => {
    document.body.classList.toggle('menu-is-open', menuOpen)
    return () => document.body.classList.remove('menu-is-open')
  }, [menuOpen])

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1025px)')
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const go = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (menuOpen) {
      setMenuOpen(false)
      window.setTimeout(() => scrollToSelector(href), 80)
      if (event.detail === 0) {
        window.setTimeout(() => toggleRef.current?.focus({ preventScroll: true }), 160)
      }
      event.preventDefault()
      return
    }
    handleAnchorClick(event, href)
  }

  const lightTone = menuOpen || !scrolled

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`}>
        <div className="nav__inner">
          <a
            className="nav__brand"
            href="#home"
            aria-label="Agadir Fine Tour — back to top"
            onClick={(event) => go(event, '#home')}
          >
            <Logo tone={lightTone ? 'light' : 'dark'} />
          </a>

          <nav className="nav__links" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={active === link.href ? 'is-active' : ''}
                aria-current={active === link.href ? 'location' : undefined}
                onClick={(event) => go(event, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a
              className="nav__whatsapp"
              href={waLink(defaultWhatsAppMessage)}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Agadir Fine Tour on WhatsApp"
            >
              <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              className={`btn btn--small nav__cta ${lightTone ? 'btn--sand' : 'btn--dark'}`}
              href="#book"
              onClick={(event) => go(event, '#book')}
            >
              Book now
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className={`nav__burger ${menuOpen ? 'is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <div className="nav__progress" ref={progressRef} aria-hidden="true" />
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        ref={menuRef}
        aria-hidden={!menuOpen}
        inert={menuOpen ? undefined : true}
      >
        <div className="mobile-menu__inner">
          <p className="mobile-menu__eyebrow">Menu · Agadir, Morocco</p>
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                data-menu-link
                style={{ '--i': index } as CSSProperties}
                onClick={(event) => go(event, link.href)}
              >
                <span className="mobile-menu__index">0{index + 1}</span>
                <span className="mobile-menu__label">{link.label}</span>
                <ArrowUpRight size={26} strokeWidth={1.3} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="mobile-menu__foot">
            <a
              className="btn btn--sand"
              href={waLink(defaultWhatsAppMessage)}
              target="_blank"
              rel="noreferrer"
            >
              Message on WhatsApp
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="mobile-menu__contact">
              <a href={`tel:${site.phoneRaw}`}>{site.phoneDisplay}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <span>Agadir · Taghazout · Morocco</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
