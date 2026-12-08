import { ArrowUp, ArrowUpRight, Instagram, MessageCircle } from 'lucide-react'
import { Logo } from './Logo'
import { site } from '../data/site'
import { activities } from '../data/activities'
import { handleAnchorClick, scrollToTop } from '../lib/scroll'
import { waLink } from '../lib/whatsapp'

const explore = [
  { href: '#experiences', label: 'All experiences' },
  { href: '#featured', label: 'Golden hour camel ride' },
  { href: '#region', label: 'The region' },
  { href: '#gallery', label: 'Field notes' },
  { href: '#how-to-book', label: 'How booking works' },
  { href: '#faq', label: 'Questions' },
]

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a
              href="#home"
              aria-label="Agadir Fine Tour — back to top"
              onClick={(event) => {
                event.preventDefault()
                scrollToTop()
              }}
            >
              <Logo tone="light" withTagline />
            </a>
            <p>
              Activities and excursions in and around Agadir — desert rides,
              mountain pools, surf and the Atlantic.
            </p>
            <a
              className="footer__instagram"
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={17} strokeWidth={1.6} aria-hidden="true" />
              {site.instagramHandle}
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <nav className="footer__col" aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explore</h2>
            {explore.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleAnchorClick(event, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <nav className="footer__col" aria-labelledby="footer-experiences">
            <h2 id="footer-experiences">Experiences</h2>
            {activities.map((activity) => (
              <a
                key={activity.slug}
                href="#experiences"
                onClick={(event) => handleAnchorClick(event, '#experiences')}
              >
                {activity.name}
              </a>
            ))}
          </nav>

          <div className="footer__col footer__contact">
            <h2>Contact</h2>
            <a href={`tel:${site.phoneRaw}`}>{site.phoneDisplay}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>Agadir · Taghazout · Morocco</span>
            <a
              className="btn btn--sand btn--small"
              href={waLink("Hello Agadir Fine Tour, I'd like to ask about an experience.")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} strokeWidth={1.7} aria-hidden="true" />
              WhatsApp us
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Agadir Fine Tour. All rights reserved.</p>
          <p className="footer__disclaimer">
            Prices shown are starting prices. Availability, pick-up and final
            details are confirmed directly on WhatsApp.
          </p>
          <button type="button" className="footer__top-link" onClick={scrollToTop}>
            Back to top
            <ArrowUp size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
