import type { SiteConfig } from "../types";
import { SectionHeading } from "./SectionHeading";

type AboutProps = Pick<SiteConfig, "about">;

export function About({ about }: AboutProps) {
  return (
    <section className="about section shell" id="histoire" aria-labelledby="about-title">
      <div
        className="about-art"
        role="img"
        aria-label={about.imageAlt}
      >
        <span className="about-stamp">{about.imageLabel}</span>
        <div className="chat-scene" aria-hidden="true">
          <span className="chat-spark chat-spark--one">✦</span>
          <span className="chat-spark chat-spark--two">✦</span>
          <div className="chat-phone">
            <span className="chat-phone__speaker" />
            <div className="chat-header"><i>M</i><span>Marguerite<small>en ligne</small></span></div>
            <p className="chat-bubble chat-bubble--in">Bonjour ! Parlez-moi de votre projet 🌼</p>
            <p className="chat-bubble chat-bubble--out">Je suis céramiste et j’aime les couleurs naturelles.</p>
            <p className="chat-bubble chat-bubble--in">Parfait, je vois déjà une belle piste…</p>
            <span className="chat-input">Votre message… <i>→</i></span>
          </div>
        </div>
      </div>

      <div className="about-copy">
        <div id="about-title">
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
        </div>
        {about.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <blockquote>{about.highlight}</blockquote>
      </div>
    </section>
  );
}
