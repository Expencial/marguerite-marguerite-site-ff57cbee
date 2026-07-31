import type { SiteConfig } from "../types";
import { SectionHeading } from "./SectionHeading";

type ContactProps = Pick<SiteConfig, "contact">;

export function Contact({ contact }: ContactProps) {
  return (
    <section className="contact section shell" id="projet" aria-labelledby="contact-title">
      <div className="contact-card">
        <div className="contact-copy" id="contact-title">
          <SectionHeading eyebrow={contact.eyebrow} title={contact.title} />
          <p>{contact.intro}</p>
        </div>

        <div className="project-note" aria-label="Pour commencer">
          <span className="project-note__tape" aria-hidden="true" />
          <p className="project-note__label">Pour commencer, partagez</p>
          <ul>
            {contact.prompts.map((prompt) => (
              <li key={prompt}>
                <span aria-hidden="true">✓</span>
                {prompt}
              </li>
            ))}
          </ul>
          <p className="project-note__footer">{contact.note}</p>
        </div>
      </div>
    </section>
  );
}
