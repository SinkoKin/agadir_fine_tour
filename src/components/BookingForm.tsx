import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react'
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  MessageCircle,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { activities } from '../data/activities'
import { site } from '../data/site'
import {
  buildBookingMessage,
  formatDate,
  waLink,
  type BookingRequest,
} from '../lib/whatsapp'
import { scrollToSelector } from '../lib/scroll'

interface BookingFormProps {
  preselectedSlug: string | null
  selectionToken: number
}

interface FormState {
  activity: string
  date: string
  time: string
  adults: string
  children: string
  name: string
  hotel: string
  message: string
}

type Errors = Partial<Record<keyof FormState, string>>

const emptyForm: FormState = {
  activity: '',
  date: '',
  time: '',
  adults: '2',
  children: '0',
  name: '',
  hotel: '',
  message: '',
}

function todayISO(): string {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  return new Date(now.getTime() - offset * 60_000).toISOString().slice(0, 10)
}

export function BookingForm({ preselectedSlug, selectionToken }: BookingFormProps) {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<BookingRequest | null>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const firstFieldRef = useRef<HTMLSelectElement>(null)
  const today = useMemo(todayISO, [])

  useEffect(() => {
    if (!preselectedSlug) return
    setForm((current) => ({ ...current, activity: preselectedSlug }))
    setErrors((current) => ({ ...current, activity: undefined }))
    setSent(null)
    const timer = window.setTimeout(() => {
      scrollToSelector('#book')
      window.setTimeout(() => firstFieldRef.current?.focus({ preventScroll: true }), 900)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [preselectedSlug, selectionToken])

  useEffect(() => {
    if (!sent) return
    const timer = window.setTimeout(() => successRef.current?.focus(), 120)
    return () => window.clearTimeout(timer)
  }, [sent])

  const selected = activities.find((activity) => activity.slug === form.activity)

  const update = (field: keyof FormState) => (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const validate = (): Errors => {
    const next: Errors = {}
    if (!form.activity) next.activity = 'Please choose an experience.'
    if (!form.date) next.date = 'Please choose a preferred date.'
    else if (form.date < today) next.date = 'Please choose today or a future date.'
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (!form.hotel.trim()) next.hotel = 'Please add your hotel or pick-up place.'
    const adults = Number(form.adults)
    if (!Number.isFinite(adults) || adults < 1) next.adults = 'At least one adult is required.'
    const children = Number(form.children)
    if (!Number.isFinite(children) || children < 0) next.children = 'Enter 0 or more.'
    return next
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0] as keyof FormState
      const field = document.getElementById(`booking-${firstKey}`)
      field?.focus()
      return
    }

    const activity = activities.find((item) => item.slug === form.activity)
    if (!activity) return

    const request: BookingRequest = {
      activityName: activity.name,
      activityPriceLabel: activity.priceLabel,
      date: form.date,
      time: form.time,
      adults: Number(form.adults),
      children: Number(form.children),
      name: form.name.trim(),
      hotel: form.hotel.trim(),
      message: form.message,
    }

    const message = buildBookingMessage(request)
    setSent(request)

    const link = document.createElement('a')
    link.href = waLink(message)
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  const reset = () => {
    setForm(emptyForm)
    setErrors({})
    setSent(null)
    window.setTimeout(() => firstFieldRef.current?.focus(), 80)
  }

  return (
    <section className="section booking" id="book" aria-labelledby="booking-title">
      <div className="container">
        <div className="section-head js-reveal">
          <span className="eyebrow">07 — Booking</span>
          <span className="section-head__meta">WhatsApp · One minute</span>
        </div>

        <div className="booking__grid">
          <div className="booking__intro">
            <h2 className="display-xl js-reveal" id="booking-title">
              Tell us your
              <br />
              <em>kind of day.</em>
            </h2>
            <p className="js-reveal">
              Fill in the details below and we'll write the WhatsApp message for
              you. Press send in WhatsApp and the team will reply with availability,
              the price to confirm and where to meet.
            </p>

            <ul className="booking__assurances js-reveal">
              <li>
                <ShieldCheck size={18} strokeWidth={1.6} aria-hidden="true" />
                <span>
                  <strong>No online payment.</strong> No card details are asked for
                  on this website.
                </span>
              </li>
              <li>
                <MessageCircle size={18} strokeWidth={1.6} aria-hidden="true" />
                <span>
                  <strong>A real reply.</strong> The team answers directly on
                  WhatsApp with what is possible.
                </span>
              </li>
              <li>
                <CalendarDays size={18} strokeWidth={1.6} aria-hidden="true" />
                <span>
                  <strong>A request, not a charge.</strong> Your place is confirmed
                  when the team replies.
                </span>
              </li>
            </ul>

            <figure className="booking__figure js-reveal-media">
              <img
                src="/images/camel-portrait.webp"
                width="900"
                height="1200"
                loading="lazy"
                decoding="async"
                alt="A camel train silhouetted against the setting sun near Agadir"
              />
              <figcaption>Golden hour · near Agadir</figcaption>
            </figure>
          </div>

          <div className="booking__panel">
            {sent ? (
              <div
                className="booking__success"
                ref={successRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
              >
                <span className="booking__success-icon" aria-hidden="true">
                  <Check size={26} strokeWidth={1.8} />
                </span>
                <p className="eyebrow">Message ready</p>
                <h3>One more tap in WhatsApp.</h3>
                <p>
                  WhatsApp should have opened in a new tab with your request
                  written out. If it did not open, use the button below.
                </p>

                <dl className="booking__summary">
                  <div>
                    <dt>Experience</dt>
                    <dd>{sent.activityName}</dd>
                  </div>
                  <div>
                    <dt>Date</dt>
                    <dd>{formatDate(sent.date)}</dd>
                  </div>
                  <div>
                    <dt>Group</dt>
                    <dd>
                      {sent.adults} {sent.adults === 1 ? 'adult' : 'adults'}
                      {sent.children > 0
                        ? `, ${sent.children} ${sent.children === 1 ? 'child' : 'children'}`
                        : ''}
                    </dd>
                  </div>
                  <div>
                    <dt>Name</dt>
                    <dd>{sent.name}</dd>
                  </div>
                </dl>

                <a
                  className="btn btn--dark btn--block"
                  href={waLink(buildBookingMessage(sent))}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open WhatsApp
                  <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
                </a>

                <p className="booking__success-note">
                  This is a request. Your booking is confirmed only when{' '}
                  {site.name} replies with availability.
                </p>

                <button type="button" className="booking__again" onClick={reset}>
                  Prepare another request
                </button>
              </div>
            ) : (
              <form className="booking-form" onSubmit={onSubmit} noValidate>
                <div className="booking-form__head">
                  <span className="booking-form__step">Booking request</span>
                  <span className="booking-form__time">
                    <Users size={15} strokeWidth={1.7} aria-hidden="true" />
                    Takes about a minute
                  </span>
                </div>

                <div className="field">
                  <label htmlFor="booking-activity">Experience <span aria-hidden="true">*</span></label>
                  <div className="field__select">
                    <select
                      id="booking-activity"
                      name="activity"
                      ref={firstFieldRef}
                      value={form.activity}
                      onChange={update('activity')}
                      aria-invalid={Boolean(errors.activity)}
                      aria-describedby={errors.activity ? 'error-activity' : undefined}
                      required
                    >
                      <option value="">Choose an experience…</option>
                      {activities.map((activity) => (
                        <option key={activity.slug} value={activity.slug}>
                          {activity.name} — {activity.priceLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.activity && (
                    <p className="field__error" id="error-activity">
                      {errors.activity}
                    </p>
                  )}
                  {selected && (
                    <p className="field__hint">
                      {selected.category} · {selected.priceLabel}. Final details are
                      confirmed on WhatsApp.
                    </p>
                  )}
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="booking-date">Preferred date <span aria-hidden="true">*</span></label>
                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={update('date')}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'error-date' : undefined}
                      required
                    />
                    {errors.date && (
                      <p className="field__error" id="error-date">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="booking-time">Preferred time</label>
                    <select
                      id="booking-time"
                      name="time"
                      value={form.time}
                      onChange={update('time')}
                    >
                      <option value="">Flexible / not sure</option>
                      <option value="Morning">Morning</option>
                      <option value="Late morning">Late morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Late afternoon">Late afternoon</option>
                      <option value="Sunset / golden hour">Sunset / golden hour</option>
                    </select>
                  </div>
                </div>

                <div className="field-row field-row--party">
                  <div className="field">
                    <label htmlFor="booking-adults">Adults <span aria-hidden="true">*</span></label>
                    <input
                      id="booking-adults"
                      name="adults"
                      type="number"
                      min="1"
                      max="30"
                      inputMode="numeric"
                      value={form.adults}
                      onChange={update('adults')}
                      aria-invalid={Boolean(errors.adults)}
                      aria-describedby={errors.adults ? 'error-adults' : undefined}
                      required
                    />
                    {errors.adults && (
                      <p className="field__error" id="error-adults">
                        {errors.adults}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="booking-children">Children</label>
                    <input
                      id="booking-children"
                      name="children"
                      type="number"
                      min="0"
                      max="30"
                      inputMode="numeric"
                      value={form.children}
                      onChange={update('children')}
                      aria-describedby="children-hint"
                    />
                    <p className="field__hint" id="children-hint">
                      Add ages in the message so the team can advise.
                    </p>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="booking-name">Your name <span aria-hidden="true">*</span></label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={update('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    required
                  />
                  {errors.name && (
                    <p className="field__error" id="error-name">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="booking-hotel">
                    Hotel or pick-up place <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="booking-hotel"
                    name="hotel"
                    type="text"
                    autoComplete="street-address"
                    placeholder="Hotel name, area or address"
                    value={form.hotel}
                    onChange={update('hotel')}
                    aria-invalid={Boolean(errors.hotel)}
                    aria-describedby={
                      errors.hotel ? 'error-hotel booking-hotel-hint' : 'booking-hotel-hint'
                    }
                    required
                  />
                  <p className="field__hint" id="booking-hotel-hint">
                    Pick-up details are confirmed with you on WhatsApp.
                  </p>
                  {errors.hotel && (
                    <p className="field__error" id="error-hotel">
                      {errors.hotel}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="booking-message">Anything we should know?</label>
                  <textarea
                    id="booking-message"
                    name="message"
                    rows={4}
                    placeholder="Children's ages, riding level, allergies, vegetarian wishes, questions…"
                    value={form.message}
                    onChange={update('message')}
                  />
                </div>

                <button type="submit" className="btn btn--dark btn--block booking-form__submit">
                  Prepare my WhatsApp request
                  <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
                </button>

                <p className="booking-form__fineprint">
                  This opens WhatsApp with your message ready. Nothing is charged
                  here, and nothing is confirmed until the team replies. By sending
                  a request you agree to be contacted on WhatsApp about it.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
