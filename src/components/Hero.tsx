import type { SiteConfig } from "../types";

type HeroProps = Pick<SiteConfig, "hero">;

export function Hero({ hero }: HeroProps) {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 id="hero-title">{hero.title}</h1>
        <p className="hero-description">{hero.description}</p>
        <div className="hero-actions">
          <a className="button" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
            <span aria-hidden="true">↘</span>
          </a>
          <a className="text-link" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
            <span aria-hidden="true">→</span>
          </a>
        </div>
        <p className="availability">
          <span aria-hidden="true" />
          {hero.note}
        </p>
      </div>

      <figure
        className="hero-visual"
        role="img"
        aria-label={hero.visualAlt}
      >
        <span className="hero-visual-label">{hero.visualLabel}</span>
        <div className="site-preview" aria-hidden="true">
          <div className="preview-browser">
            <span className="browser-dot" />
            <span className="browser-dot" />
            <span className="browser-dot" />
          </div>
          <div className="preview-page">
            <div className="preview-nav"><span>atelier</span><i /></div>
            <div className="preview-copy">
              <small>BIENVENUE</small>
              <span className="preview-title" />
              <span className="preview-title preview-title--short" />
              <span className="preview-text" />
              <span className="preview-button" />
            </div>
            <div className="preview-art">
              <span className="preview-flower preview-flower--one" />
              <span className="preview-flower preview-flower--two" />
              <span className="preview-vase" />
            </div>
          </div>
          <div className="phone-preview">
            <span className="phone-speaker" />
            <span className="phone-copy" />
            <span className="phone-copy phone-copy--short" />
            <span className="phone-image" />
            <span className="phone-button" />
          </div>
        </div>
        <figcaption>{hero.visualCaption}</figcaption>
      </figure>
    </section>
  );
}
