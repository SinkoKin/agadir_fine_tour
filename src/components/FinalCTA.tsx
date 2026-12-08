import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { defaultWhatsAppMessage } from '../data/site'
import { handleAnchorClick } from '../lib/scroll'
import { waLink } from '../lib/whatsapp'

export function FinalCTA() {
  return (
    <section className="final" id="final" aria-labelledby="final-title">
      <div className="final__media" aria-hidden="true">
        <img
          src="/images/taghazout-wide.webp"
          width="1920"
          height="1080"
          loading="lazy"
          decoding="async"
          alt=""
        />
      </div>
      <div className="final__veil" aria-hidden="true" />

      <div className="container final__inner">
        <span className="eyebrow eyebrow--light js-reveal">
          The last light · Taghazout
        </span>

        <h2 className="display-xl js-reveal" id="final-title">
          The coast is calling.
          <br />
          <em>Answer with a message.</em>
        </h2>

        <p className="final__lede js-reveal">
          Tell us when you are in Agadir, who is travelling and what kind of day
          you have in mind. We will take it from there.
        </p>

        <div className="final__actions js-reveal">
          <a
            className="btn btn--sand"
            href="#book"
            onClick={(event) => handleAnchorClick(event, '#book')}
          >
            Plan your experience
            <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <a
            className="btn btn--ghost"
            href={waLink(defaultWhatsAppMessage)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} strokeWidth={1.7} aria-hidden="true" />
            Message on WhatsApp
          </a>
        </div>

        <div className="final__foot js-reveal">
          <span>Agadir · Taghazout · Morocco</span>
          <span>30.4278° N — 9.5981° W</span>
        </div>
      </div>

      <div className="final__horizon" aria-hidden="true">
        <span />
      </div>
    </section>
  )
}
