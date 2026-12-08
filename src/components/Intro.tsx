export function Intro() {
  return (
    <section className="section intro" id="story" aria-labelledby="intro-title">
      <div className="container">
        <div className="section-head js-reveal">
          <span className="eyebrow">01 — The story</span>
          <span className="section-head__meta">Agadir · Taghazout · Morocco</span>
        </div>

        <div className="intro__head">
          <h2 className="display-xl js-reveal" id="intro-title">
            One destination.
            <br />
            <em>A thousand ways</em>
            <br />
            to explore.
          </h2>

          <div className="intro__copy js-reveal">
            <p>
              Agadir sits between the mountains and the Atlantic. Behind the city,
              the light stretches over the dunes; in front, it catches the marina,
              the surf and the long beach.
            </p>
            <p>
              Agadir Fine Tour puts those days within reach: camels at golden hour,
              tracks beyond the city, mountain pools at Paradise Valley, and the
              salt air of the coast. Pick one, or let the day hold several.
            </p>

            <dl className="intro__facts">
              <div>
                <dt>Experiences</dt>
                <dd>08</dd>
              </div>
              <div>
                <dt>Elements</dt>
                <dd>04</dd>
              </div>
              <div>
                <dt>Coastline</dt>
                <dd>01</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="intro__collage">
          <figure className="intro__figure intro__figure--tall js-reveal-media">
            <div className="media-frame js-parallax">
              <img
                src="/images/intro-2.webp"
                width="900"
                height="1200"
                loading="lazy"
                decoding="async"
                alt="A guest riding a camel under a bright, cloud-streaked sky near Agadir"
              />
            </div>
            <figcaption>
              <span>Field note 01</span>
              <span>Camel ride · Agadir</span>
            </figcaption>
          </figure>

          <figure className="intro__figure intro__figure--wide js-reveal-media">
            <div className="media-frame js-parallax">
              <img
                src="/images/boat.webp"
                width="1600"
                height="1200"
                loading="lazy"
                decoding="async"
                alt="Boats moored in Agadir marina with white buildings and the hillside behind"
              />
            </div>
            <figcaption>
              <span>Agadir bay</span>
              <span>30.4278° N — 9.5981° W</span>
            </figcaption>
          </figure>

          <div className="intro__note js-reveal">
            <span className="eyebrow">Desert &amp; sea</span>
            <p>
              Where the dunes end and the Atlantic begins, a single day can hold
              mountain water, warm sand and salt air.
            </p>
            <span className="intro__note-mark" aria-hidden="true">
              ✳
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
