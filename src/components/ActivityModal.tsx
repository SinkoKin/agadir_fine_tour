import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Check, X } from 'lucide-react'
import type { Activity } from '../data/activities'
import { buildActivityMessage, waLink } from '../lib/whatsapp'
import { lockScroll, unlockScroll } from '../lib/scroll'

interface ActivityModalProps {
  activity: Activity
  onClose: () => void
  onBook: (activity: Activity) => void
}

export function ActivityModal({ activity, onClose, onBook }: ActivityModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    lockScroll()
    document.body.classList.add('modal-is-open')
    const previous = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => closeRef.current?.focus(), 30)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return
      const focusables = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.offsetParent !== null)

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
      document.body.classList.remove('modal-is-open')
      unlockScroll()
      previous?.focus()
    }
  }, [onClose])

  return createPortal(
    <div
      className="modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="activity-modal-title"
        ref={panelRef}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label="Close experience details"
        >
          <X size={20} strokeWidth={1.6} aria-hidden="true" />
        </button>

        <div className="modal__hero">
          <img
            src={activity.image}
            alt={activity.alt}
            width="1200"
            height="700"
            style={{ objectPosition: activity.imagePosition ?? 'center' }}
          />
          <div className="modal__hero-shade" aria-hidden="true" />
          <div className="modal__hero-copy">
            <span className="eyebrow">
              {activity.category} · Agadir
            </span>
            <h2 id="activity-modal-title">{activity.name}</h2>
            <p>{activity.tagline}</p>
          </div>
        </div>

        <div className="modal__content">
          <div className="modal__main">
            <p className="modal__about">{activity.about}</p>

            <div className="modal__columns">
              <div>
                <h3>What to bring</h3>
                <ul className="modal__bring">
                  {activity.bring.map((item) => (
                    <li key={item}>
                      <Check size={14} strokeWidth={2} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Good to know</h3>
                <p className="modal__note">{activity.note}</p>
              </div>
            </div>

            <p className="modal__fineprint">
              Availability, exact timing and meeting details are confirmed by the
              team on WhatsApp. Sending a request does not confirm a booking on its own.
            </p>
          </div>

          <aside className="modal__aside">
            <span className="eyebrow">Starting price</span>
            <strong>{activity.priceLabel}</strong>
            <p>Final details are confirmed with the team.</p>
            <button
              type="button"
              className="btn btn--dark btn--block"
              onClick={() => {
                onBook(activity)
                onClose()
              }}
            >
              Book this experience
              <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <a
              className="modal__wa"
              href={waLink(buildActivityMessage(activity))}
              target="_blank"
              rel="noreferrer"
            >
              Ask a question on WhatsApp
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </div>,
    document.body,
  )
}
