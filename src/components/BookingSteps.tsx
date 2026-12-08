import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { handleAnchorClick } from '../lib/scroll'

const steps = [
  {
    number: '01',
    title: 'Explore',
    text: 'Choose the experience that fits your day. Every price is visible before you ask.',
  },
  {
    number: '02',
    title: 'Request',
    text: 'Add your date, group size and hotel or pick-up place. The form writes the WhatsApp message for you.',
  },
  {
    number: '03',
    title: 'Confirm',
    text: 'Send it on WhatsApp. The team replies with availability and the meeting details.',
  },
]

export function BookingSteps() {
  return (
    <section
      className="section steps"
      id="how-to-book"
      aria-labelledby="steps-title"
    >
      <div className="steps__sun" aria-hidden="true" />
      <div className="container">
        <div className="section-head js-reveal">
          <span className="eyebrow">06 — How it works</span>
          <span className="section-head__meta">One message · No checkout</span>
        </div>

        <div className="steps__head">
          <h2 className="display-xl js-reveal" id="steps-title">
            Your adventure is
            <br />
            <em>just a message away.</em>
          </h2>
          <p className="js-reveal">
            A simple, human process: explore, send your details, and let the team
            confirm what is possible. No account, no card, no faceless checkout.
          </p>
        </div>

        <ol className="steps__list">
          {steps.map((step) => (
            <li key={step.number} className="js-reveal">
              <span className="steps__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="steps__foot">
          <p className="steps__note js-reveal">
            <MessageCircle size={18} strokeWidth={1.6} aria-hidden="true" />
            Sending a request does not confirm availability. Your place is booked
            when the team replies on WhatsApp.
          </p>
          <a
            className="btn btn--dark js-reveal"
            href="#book"
            onClick={(event) => handleAnchorClick(event, '#book')}
          >
            Start your request
            <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
