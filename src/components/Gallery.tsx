import { ArrowUpRight, Instagram } from 'lucide-react'
import { site } from '../data/site'

const images = [
  {
    src: '/images/camel-portrait.webp',
    alt: 'Camel riders moving across the dunes as the sun sets near Agadir',
    caption: 'Golden hour, near Agadir',
    position: 'center 55%',
  },
  {
    src: '/images/gallery-3.webp',
    alt: 'A guest riding a camel under a cloudy blue sky',
    caption: 'A first camel ride',
    position: 'center 40%',
  },
  {
    src: '/images/gallery-4.webp',
    alt: 'Close-up of a camel and a guest in a straw hat',
    caption: 'Close enough to say hello',
    position: 'center 38%',
  },
  {
    src: '/images/gallery-5.webp',
    alt: 'A line of camels waiting on the dunes under a clear blue sky',
    caption: 'The string moves out',
    position: 'center 45%',
  },
  {
    src: '/images/intro-2.webp',
    alt: 'A guest riding a camel under a bright, cloud-streaked sky near Agadir',
    caption: 'Under a wide sky',
    position: 'center 42%',
  },
  {
    src: '/images/gallery-6.webp',
    alt: 'A barefoot guest standing with her camels on the dunes in bright sunshine',
    caption: 'Barefoot, no hurry',
    position: 'center 52%',
  },
]

export function Gallery() {
  return (
    <section className="section gallery" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head section-head--light js-reveal">
          <span className="eyebrow">05 — Field notes</span>
          <span className="section-head__meta">Agadir · Morocco</span>
        </div>

        <div className="gallery__head">
          <h2 className="display-xl js-reveal" id="gallery-title">
            Out in <em>the sand.</em>
          </h2>
          <p className="js-reveal">
            Recent photographs from camel rides around Agadir. Real guests, real
            light, and the Atlantic somewhere behind it all.
          </p>
        </div>

        <div className="gallery__grid">
          {images.map((image, index) => (
            <figure
              className={`gallery__item gallery__item--${index + 1} js-reveal-media`}
              key={image.src}
            >
              <img
                src={image.src}
                width="900"
                height="1200"
                loading="lazy"
                decoding="async"
                alt={image.alt}
                style={{ objectPosition: image.position }}
              />
              <figcaption>
                <span>0{index + 1}</span>
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="gallery__foot js-reveal">
          <a
            className="text-link text-link--light"
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={17} strokeWidth={1.6} aria-hidden="true" />
            Follow {site.instagramHandle}
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <span>More field notes on Instagram</span>
        </div>
      </div>
    </section>
  )
}
