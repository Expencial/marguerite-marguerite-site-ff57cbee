import type { SiteConfig } from "../types";
import { SectionHeading } from "./SectionHeading";

type ServiceIconName = SiteConfig["services"]["items"][number]["icon"];

function ServiceIcon({ name }: { name: ServiceIconName }) {
  if (name === "mobile") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="13" y="5" width="22" height="38" rx="4" />
        <path d="M20 10h8M22 37h4" />
      </svg>
    );
  }

  if (name === "care") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 40S8 31 8 19a9 9 0 0 1 16-5 9 9 0 0 1 16 5c0 12-16 21-16 21Z" />
        <path d="M18 24h12M24 18v12" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 5c1 11 5 15 16 16-11 1-15 5-16 17-1-12-5-16-16-17C19 20 23 16 24 5Z" />
      <path d="M38 6c.3 4 2 5.7 6 6-4 .3-5.7 2-6 6-.3-4-2-5.7-6-6 4-.3 5.7-2 6-6Z" />
    </svg>
  );
}

type ServicesProps = Pick<SiteConfig, "services">;

export function Services({ services }: ServicesProps) {
  return (
    <section className="services section" id="savoir-faire" aria-labelledby="services-title">
      <div className="shell">
        <div id="services-title">
          <SectionHeading
            eyebrow={services.eyebrow}
            title={services.title}
            intro={services.intro}
            align="center"
          />
        </div>
        <div className="service-grid">
          {services.items.map((service, index) => (
            <article className="service-card" key={service.title}>
              <span className="service-number">0{index + 1}</span>
              <div className="service-icon">
                <ServiceIcon name={service.icon} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
