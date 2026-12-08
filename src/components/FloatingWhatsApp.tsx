import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { defaultWhatsAppMessage, site } from '../data/site'
import { waLink } from '../lib/whatsapp'

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setVisible(window.scrollY > window.innerHeight * 0.9)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <a
      className={`wa-float ${visible ? 'is-visible' : ''}`}
      href={waLink(defaultWhatsAppMessage)}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with ${site.name} on WhatsApp`}
      tabIndex={visible ? 0 : -1}
    >
      <span className="wa-float__pulse" aria-hidden="true" />
      <span className="wa-float__icon" aria-hidden="true">
        <MessageCircle size={22} strokeWidth={1.7} />
      </span>
      <span className="wa-float__label">
        <span>WhatsApp us</span>
        <small>Usually answered by the team</small>
      </span>
    </a>
  )
}
