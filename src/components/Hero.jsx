import { hero, site } from '../data/content'
import AsciiSword from './AsciiSword'

function Target() {
  return (
    <svg className="target" viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="200" cy="200" r="64" opacity=".5" />
        <circle cx="200" cy="200" r="104" opacity=".35" strokeDasharray="5 7" />
        <circle cx="200" cy="200" r="144" opacity=".22" />
        <circle cx="200" cy="200" r="178" opacity=".12" strokeDasharray="2 9" />
        <path d="M200 6v54M200 340v54M6 200h54M340 200h54" opacity=".4" />
        <path d="M188 200h24M200 188v24" opacity=".7" />
        <path d="M40 40l28 28M360 40l-28 28M40 360l28-28M360 360l-28-28" opacity=".25" />
      </g>
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="shell">
        <div className="section-meta">
          <span className="section-meta__path">/ home</span>
          <span>
            {site.volume} // Dante
          </span>
        </div>

        <div className="hero__grid">
          <div className="hero__copy">
            <p className="eyebrow" data-reveal>
              {hero.eyebrow}
            </p>

            <h1 className="hero__name" data-reveal style={{ '--delay': '60ms' }}>
              {site.brand}
            </h1>

            <p className="hero__rank" data-reveal style={{ '--delay': '110ms' }}>
              &ldquo;{hero.rank}&rdquo;
            </p>

            <p className="hero__lead" data-reveal style={{ '--delay': '150ms' }}>
              {site.role}
            </p>

            <p className="hero__sub" data-reveal style={{ '--delay': '190ms' }}>
              {site.subtitle}
            </p>
          </div>

          <div className="hero__art" data-reveal style={{ '--delay': '120ms' }}>
            <div className="hero__art-top">
              <span>{hero.figure}</span>
              <span>{hero.figureNumber}</span>
            </div>

            <Target />
            <AsciiSword />

            <div className="hero__art-foot">
              <span>{hero.artCaption}</span>
              <span>{hero.artBrand}</span>
            </div>
          </div>
        </div>

        <div className="hero__foot">
          <span className="hero__status">
            <i aria-hidden="true" />
            {site.status}
          </span>
          <span>{site.signOff}</span>
        </div>
      </div>
    </section>
  )
}
