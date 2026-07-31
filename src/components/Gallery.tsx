import type { CSSProperties } from "react";
import type { SiteConfig } from "../types";
import { SectionHeading } from "./SectionHeading";

type GalleryProps = Pick<SiteConfig, "gallery">;

export function Gallery({ gallery }: GalleryProps) {
  return (
    <section className="gallery section shell" aria-labelledby="gallery-title">
      <div id="gallery-title">
        <SectionHeading
          eyebrow={gallery.eyebrow}
          title={gallery.title}
          intro={gallery.intro}
        />
      </div>
      <div className="gallery-grid">
        {gallery.items.map((item, index) => {
          const style = {
            "--gallery-light": item.colors[0],
            "--gallery-dark": item.colors[1],
          } as CSSProperties;

          return (
            <figure className={`gallery-card gallery-card--${index + 1}`} key={item.label}>
              <div
                className="gallery-placeholder"
                style={style}
                role="img"
                aria-label={item.alt}
              >
                <span className="gallery-browser" aria-hidden="true">
                  <i /><i /><i />
                </span>
                <span className="gallery-kicker" aria-hidden="true" />
                <span className="gallery-heading" aria-hidden="true" />
                <span className="gallery-heading gallery-heading--short" aria-hidden="true" />
                <span className="gallery-button" aria-hidden="true" />
                <span className="gallery-shape" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>{item.label}</strong>
                <span>{item.caption}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
