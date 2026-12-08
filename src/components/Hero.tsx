import { ArrowDownRight, ArrowRight, Sun } from 'lucide-react'
import { handleAnchorClick } from '../lib/scroll'

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <img
          src="/images/hero.webp"
          srcSet="/images/hero-960.webp 960w, /images/hero.webp 1920w"
          sizes="100vw"
          width="1920"
          height="1080"
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__sun" aria-hidden="true" />

      <div className="hero__coords">
        <span>30.4278° N</span>
        <span>9.5981° W</span>
      </div>

      <div className="hero__content container">
        <p className="eyebrow hero__eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          Agadir · Taghazout · Morocco
        </p>

        <h1 className="hero__title" id="hero-title">
          <span className="hero__title-line">
            <span>Discover Morocco.</span>
          </span>
          <span className="hero__title-line">
            <span>
              Feel the <em>adventure.</em>
            </span>
          </span>
        </h1>

        <p className="hero__lede">
          Desert adventures, ocean experiences and unforgettable moments around
          Agadir and Taghazout.
        </p>

        <div className="hero__actions">
          <a
            className="btn btn--sand"
            href="#experiences"
            onClick={(event) => handleAnchorClick(event, '#experiences')}
          >
            Explore experiences
            <ArrowDownRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <a
            className="btn btn--ghost"
            href="#book"
            onClick={(event) => handleAnchorClick(event, '#book')}
          >
            Plan your adventure
            <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>

      <aside className="hero__aside">
        <Sun size={22} strokeWidth={1.2} aria-hidden="true" />
        <div>
          <span className="hero__aside-label">The golden hour</span>
          <p>Camel rides on the dunes near Agadir.</p>
        </div>
      </aside>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-text">Scroll to explore</span>
        <span className="hero__scroll-line">
          <span className="hero__scroll-dot" />
        </span>
      </div>

      <div className="hero__horizon" aria-hidden="true">
        <span className="hero__horizon-dot" />
      </div>
    </section>
  )
}
