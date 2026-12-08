import { useState } from 'react'
import { ArrowUpRight, Mail, MessageCircle, Plus } from 'lucide-react'
import { site, defaultWhatsAppMessage } from '../data/site'
import { waLink } from '../lib/whatsapp'

const faqs = [
  {
    question: 'How do I book an experience?',
    answer:
      'Choose an experience, fill in the booking request on this page, and press the button to open WhatsApp. Your message is already written; press send and the team replies with availability and the meeting details. There is no account and no online payment.',
  },
  {
    question: 'Do I have to pay online?',
    answer:
      'No. This website never asks for your card details. The prices shown are starting prices published by Agadir Fine Tour, and the final price is confirmed by the team on WhatsApp before anything is agreed.',
  },
  {
    question: 'Are the prices per person?',
    answer:
      'The “From” prices are the starting prices shown on the official Agadir Fine Tour website. Whether a price applies per person or per vehicle — and any child pricing — is confirmed by the team on WhatsApp with your dates and group details.',
  },
  {
    question: 'Can you pick us up from our hotel?',
    answer:
      'The booking request asks for your hotel or pick-up place. Whether pick-up is included, which areas are covered and any cost are confirmed on WhatsApp; they are not published on the website, so please ask before you book.',
  },
  {
    question: "I've never ridden a camel or a horse. Is that a problem?",
    answer:
      'No experience is needed for the camel ride: hold the handle and lean back as the camel stands. Horse riding also welcomes beginners — tell the team your riding level when you book. For quad biking there is a safety briefing, and you should ask about the minimum driver age before booking.',
  },
  {
    question: 'Can children join?',
    answer:
      'The team asks you to mention children — their ages, plus any vegetarian wishes or allergies — for the Camel Ride & BBQ. Age limits and child pricing for the other experiences are confirmed directly with the team on WhatsApp.',
  },
  {
    question: 'What happens if the sea or the weather is unsuitable?',
    answer:
      'Jet ski and boat departures depend on the sea, and Paradise Valley water levels depend on the season and recent rain. Send the team your date and ask about conditions before you go. The current weather and cancellation policy is confirmed with you directly when you book.',
  },
  {
    question: 'Where do we meet?',
    answer:
      'The meeting point is confirmed by the team on WhatsApp once your date and experience are agreed. No public street address or map pin is published, so please do not travel to a location until you have that confirmation.',
  },
  {
    question: 'What should we bring?',
    answer:
      'Each experience has its own short packing note — from closed shoes and long trousers for camel riding, to swimwear, sunscreen and a towel for the coast. You will find the full list on each experience card and in the details window.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="section-head js-reveal">
          <span className="eyebrow">08 — Good to know</span>
          <span className="section-head__meta">Straight answers</span>
        </div>

        <div className="faq__grid">
          <div className="faq__intro">
            <h2 className="display-xl js-reveal" id="faq-title">
              Questions,
              <br />
              <em>answered plainly.</em>
            </h2>
            <p className="js-reveal">
              If something is not covered here, message the team. They would
              rather answer one more question than have you arrive unsure.
            </p>

            <div className="faq__contact js-reveal">
              <a href={waLink(defaultWhatsAppMessage)} target="_blank" rel="noreferrer">
                <MessageCircle size={18} strokeWidth={1.6} aria-hidden="true" />
                <span>
                  WhatsApp
                  <strong>{site.phoneDisplay}</strong>
                </span>
                <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </a>
              <a href={`mailto:${site.email}`}>
                <Mail size={18} strokeWidth={1.6} aria-hidden="true" />
                <span>
                  Email
                  <strong>{site.email}</strong>
                </span>
                <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="faq__list">
            {faqs.map((faq, index) => {
              const isOpen = open === index
              return (
                <div
                  className={`faq__item ${isOpen ? 'is-open' : ''}`}
                  key={faq.question}
                >
                  <h3>
                    <button
                      type="button"
                      className="faq__question"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      onClick={() => setOpen(isOpen ? null : index)}
                    >
                      <span className="faq__number">0{index + 1}</span>
                      <span className="faq__label">{faq.question}</span>
                      <span className="faq__icon" aria-hidden="true">
                        <Plus size={18} strokeWidth={1.6} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    className="faq__panel"
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    hidden={!isOpen}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
