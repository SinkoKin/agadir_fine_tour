import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Activity } from '../data/activities'

interface FeaturedProps {
  onBook: (activity: Activity) => void
  activities: Activity[]
}

export function Featured({ onBook, activities }: FeaturedProps) {
  const camelRide = activities.find((activity) => activity.slug === 'camel-ride')
  const camelBbq = activities.find((activity) => activity.slug === 'camel-ride-bbq')

  return (
    <section className="featured" id="featured" aria-labelledby="featured-title">
      <div className="featured__text">
        <div className="section-head section-head--light js-reveal">
          <span className="eyebrow">Featured experience</span>
          <span className="section-head__meta">No. 01 / Desert</span>
        </div>

        <div className="featured__inner">
          <h2 className="display-xl js-reveal" id="featured-title">
            The desert,
            <br />
            <em>at golden hour.</em>
          </h2>

          <p className="featured__lede js-reveal">
            Slow steps. Long shadows. A sky that changes colour while the camels
            move at their own pace. This is the picture many visitors want to take
            home — and the one that stays with them.
          </p>

          <dl className="featured__facts js-reveal">
            <div>
              <dt>The light</dt>
              <dd>Golden hour on the dunes near Agadir.</dd>
            </div>
            <div>
              <dt>The pace</dt>
              <dd>Slow, unhurried, no experience needed.</dd>
            </div>
            <div>
              <dt>The price</dt>
              <dd>From €18. Camel Ride &amp; BBQ from €25.</dd>
            </div>
          </dl>

          <div className="featured__actions js-reveal">
            {camelRide && (
              <button
                type="button"
                className="btn btn--sand"
                onClick={() => onBook(camelRide)}
              >
                Book this experience
                <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
              </button>
            )}
            {camelBbq && (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => onBook(camelBbq)}
              >
                Add the BBQ
                <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="featured__fineprint js-reveal">
            Availability and meeting details are confirmed on WhatsApp. No payment
            is taken on this website.
          </p>
        </div>
      </div>

      <figure className="featured__media js-reveal-media">
        <div className="featured__media-inner js-parallax">
          <img
            src="/images/camel-bbq.webp"
            width="1600"
            height="1200"
            loading="lazy"
            decoding="async"
            alt="A camel train resting on the dunes as the sun sets near Agadir"
          />
        </div>
        <figcaption>
          <span>Golden hour / near Agadir</span>
          <span>30.4278° N — 9.5981° W</span>
        </figcaption>
      </figure>
    </section>
  )
}
