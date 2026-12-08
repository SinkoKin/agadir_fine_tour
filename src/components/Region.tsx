import { ArrowUpRight } from 'lucide-react'
import type { Activity } from '../data/activities'

interface RegionProps {
  onBook: (activity: Activity) => void
  activities: Activity[]
}

export function Region({ onBook, activities }: RegionProps) {
  const paradise = activities.find((activity) => activity.slug === 'paradise-valley')
  const boat = activities.find((activity) => activity.slug === 'boat-tour')

  return (
    <section className="section region" id="region" aria-labelledby="region-title">
      <div className="container">
        <div className="section-head js-reveal">
          <span className="eyebrow">03 — The landscape</span>
          <span className="section-head__meta">Agadir · Taghazout · Paradise Valley</span>
        </div>

        <div className="region__head">
          <h2 className="display-xl js-reveal" id="region-title">
            More than a destination.
            <br />
            <em>A feeling.</em>
          </h2>
          <p className="region__lede js-reveal">
            Agadir is not one view. It is the marina at noon, the mountain pools of
            Paradise Valley, the surf light at Taghazout and the quiet of the dunes
            at the end of the day. You do not have to choose.
          </p>
        </div>

        <div className="region__grid">
          <figure className="region__figure region__figure--coast js-reveal-media">
            <img
              src="/images/taghazout.webp"
              width="1600"
              height="1067"
              loading="lazy"
              decoding="async"
              alt="Taghazout fishing village and blue boats at sunset on the Moroccan Atlantic coast"
            />
            <div className="region__shade" aria-hidden="true" />
            <figcaption>
              <span className="eyebrow">The coast · Taghazout</span>
              <h3>White houses, blue boats.</h3>
              <p>
                North of Agadir, the surf town settles into the cliff and the
                Atlantic keeps moving.
              </p>
            </figcaption>
          </figure>

          <div className="region__side">
            <figure className="region__figure region__figure--valley js-reveal-media">
              <img
                src="/images/paradise.webp"
                width="800"
                height="898"
                loading="lazy"
                decoding="async"
                alt="Rock pools and warm cliffs at Paradise Valley in the mountains north of Agadir"
              />
              <div className="region__shade" aria-hidden="true" />
              <figcaption>
                <span className="eyebrow">The mountains · Paradise Valley</span>
                <h3>Cooler air, palm shade.</h3>
                {paradise && (
                  <button
                    type="button"
                    className="region__link"
                    onClick={() => onBook(paradise)}
                  >
                    Book Paradise Valley
                    <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                )}
              </figcaption>
            </figure>

            <article className="region__card">
              <span className="eyebrow">The bay · Agadir</span>
              <h3>The old Kasbah from the water.</h3>
              <p>
                The marina, the bay and the hill of the old Kasbah — a different
                angle on the city.
              </p>
              {boat && (
                <button
                  type="button"
                  className="text-link text-link--dark"
                  onClick={() => onBook(boat)}
                >
                  Book a boat tour
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </button>
              )}
              <span className="region__coord">30.4278° N — 9.5981° W</span>
            </article>
          </div>
        </div>

        <p className="region__note js-reveal">
          Water levels and sea conditions change with the weather. Ask us before
          you go — we will tell you what is possible that day.
        </p>
      </div>
    </section>
  )
}
