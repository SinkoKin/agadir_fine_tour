import {
  ArrowUpRight,
  CreditCard,
  MessageCircle,
  Tag,
  Users,
} from 'lucide-react'
import { defaultWhatsAppMessage } from '../data/site'
import { waLink } from '../lib/whatsapp'
import { handleAnchorClick } from '../lib/scroll'

const reasons = [
  {
    icon: Tag,
    title: 'Prices before you ask',
    text: 'Every experience shows its starting price. The team confirms the final details with you.',
  },
  {
    icon: MessageCircle,
    title: 'Answers on WhatsApp',
    text: 'No forms disappearing into an inbox. Your request opens a WhatsApp message you can send in one tap.',
  },
  {
    icon: CreditCard,
    title: 'No online payment',
    text: 'This site never asks for your card details. Nothing is charged here.',
  },
  {
    icon: Users,
    title: 'Space for your group',
    text: 'Children, larger groups, vegetarian wishes or allergies: put them in your message so the team can answer.',
  },
]

export function Why() {
  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="container">
        <div className="section-head js-reveal">
          <span className="eyebrow">04 — Why Agadir Fine Tour</span>
          <span className="section-head__meta">Based in Agadir · Morocco</span>
        </div>

        <div className="why__grid">
          <div className="why__intro">
            <h2 className="display-xl js-reveal" id="why-title">
              A clear price.
              <br />
              A direct answer.
              <br />
              <em>No small print.</em>
            </h2>
            <p className="js-reveal">
              Planning a day out should not feel like checkout. Agadir Fine Tour
              keeps it human: you see the price, you send a message, and the team
              replies with what is actually possible.
            </p>

            <div className="why__promise js-reveal">
              <span className="why__promise-mark" aria-hidden="true">
                ✳
              </span>
              <p>
                No online payment. No card details. No instant “confirmed” that
                isn't.
              </p>
            </div>

            <a
              className="text-link js-reveal"
              href={waLink(defaultWhatsAppMessage)}
              target="_blank"
              rel="noreferrer"
            >
              Ask us anything
              <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <ul className="why__list">
            {reasons.map((reason, index) => {
              const Icon = reason.icon
              return (
                <li key={reason.title} className="js-reveal">
                  <span className="why__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3>{reason.title}</h3>
                    <p>{reason.text}</p>
                  </div>
                  <span className="why__num" aria-hidden="true">
                    0{index + 1}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="why__foot js-reveal">
          <p>Want the practical version?</p>
          <a
            className="text-link"
            href="#how-to-book"
            onClick={(event) => handleAnchorClick(event, '#how-to-book')}
          >
            See how booking works
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
